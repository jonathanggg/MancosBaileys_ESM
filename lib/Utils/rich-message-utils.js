/**
 * Lia@Changes 09-04-26 [WIP]
 * Adds support for tables and code blocks with richResponseMessage (wrapped inside botForwardedMessage).
 *
 * If you use or copy this code, please credit my name or project. AND DO NOT CHANGE THIS NOTE
 */
import { getRandomValues, randomUUID } from 'crypto';
import { DONATE_URL, LEXER_REGEX } from '../Defaults/index.js';
import { LANGUAGE_KEYWORDS } from '../WABinary/constants.js';
import { CodeHighlightType, RichSubMessageType } from '../Types/RichType.js';
import { proto } from '../../WAProto/index.js';
import { unixTimestampSeconds } from './generics.js';
const NOOP = new Set([]);
export const tokenizeCode = (code, language = 'javascript') => {
    const keywords = LANGUAGE_KEYWORDS[language] || NOOP;
    const blocks = [];
    LEXER_REGEX.lastIndex = 0;
    let match;
    while ((match = LEXER_REGEX.exec(code)) !== null) {
        if (match[1]) {
            blocks.push({ highlightType: CodeHighlightType.COMMENT, codeContent: match[1] });
        }
        else if (match[2]) {
            blocks.push({ highlightType: CodeHighlightType.STRING, codeContent: match[2] });
        }
        else if (match[3]) {
            blocks.push({
                highlightType: keywords.has(match[3]) ? CodeHighlightType.KEYWORD : CodeHighlightType.METHOD,
                codeContent: match[3],
            });
        }
        else if (match[4]) {
            blocks.push({
                highlightType: keywords.has(match[4]) ? CodeHighlightType.KEYWORD : CodeHighlightType.DEFAULT,
                codeContent: match[4],
            });
        }
        else if (match[5]) {
            blocks.push({ highlightType: CodeHighlightType.NUMBER, codeContent: match[5] });
        }
        else {
            blocks.push({ highlightType: CodeHighlightType.DEFAULT, codeContent: match[6] });
        }
    }
    return blocks;
};
// Lia@Changes 09-04-26 --- Inject buffer into unifiedResponse.data to support proper rendering of rich messages (ex: tables and code blocks)
const DEFAULT_LANGUAGE = 'javascript';
const layout = (primitive) => ({ view_model: { primitive, __typename: 'GenAISingleLayoutViewModel' } });
const scrollLayout = (primitives) => ({ view_model: { primitives, __typename: 'GenAIHScrollLayoutViewModel' } });
const asArray = (value) => Array.isArray(value) ? value : [value];
// Accepts 'https://...' or { url: 'https://...' }
const urlOf = (value) => String((typeof value === 'object' && value ? value.url : value) ?? '');
const markdownSection = (text, inlineEntities) => layout({
    text,
    inline_entities: inlineEntities || [],
    __typename: 'GenAIMarkdownTextUXPrimitive'
});
const imageSection = (url) => layout({
    media: { url, mime_type: 'image/png' },
    imagine_type: 'IMAGE',
    status: { status: 'READY' },
    __typename: 'GenAIImaginePrimitive'
});
// Sections of the blocks that have no submessage type of their own (video, posts, products and suggestions)
const ownSection = new WeakMap();
const withSection = (messageText, section) => {
    const submessage = { messageType: RichSubMessageType.TEXT, messageText };
    ownSection.set(submessage, section);
    return submessage;
};
const toUnifiedSections = (submessage) => {
    const own = ownSection.get(submessage);
    if (own) {
        return [own];
    }
    switch (submessage.messageType) {
        case RichSubMessageType.CODE: {
            const { codeLanguage, codeBlocks } = submessage.codeMetadata;
            return [layout({
                    language: codeLanguage,
                    code_blocks: (codeBlocks || []).map((block) => ({ content: block.codeContent, type: CodeHighlightType[block.highlightType ?? 0] })),
                    __typename: 'GenAICodeUXPrimitive'
                })];
        }
        case RichSubMessageType.CONTENT_ITEMS: {
            const reels = (submessage.contentItemsMetadata?.itemsMetadata || []).flatMap(({ reelItem }) => reelItem ? [{
                    reels_url: reelItem.videoUrl || '',
                    thumbnail_url: reelItem.thumbnailUrl || '',
                    creator: reelItem.title || '',
                    avatar_url: reelItem.profileIconUrl || '',
                    reels_title: reelItem.title || '',
                    likes_count: 0,
                    shares_count: 0,
                    view_count: 0,
                    reel_source: 'IG',
                    is_verified: false,
                    __typename: 'GenAIReelPrimitive'
                }] : []);
            return reels.length ? [scrollLayout(reels)] : [];
        }
        case RichSubMessageType.GRID_IMAGE:
            return (submessage.gridImageMetadata?.imageUrls || []).map((image) => imageSection(image.imageHighResUrl || image.imagePreviewUrl || ''));
        case RichSubMessageType.INLINE_IMAGE: {
            const { imageUrl, imageText } = submessage.imageMetadata;
            return [
                imageSection(imageUrl?.imageHighResUrl || imageUrl?.imagePreviewUrl || ''),
                ...(imageText ? [markdownSection(imageText)] : [])
            ];
        }
        case RichSubMessageType.LATEX: {
            const { text, expressions } = submessage.latexMetadata;
            const entities = (expressions || []).map((expression, index) => ({
                key: 'LATEX_' + index,
                metadata: {
                    latex_expression: expression.latexExpression || '',
                    latex_image: { url: expression.url || '', width: expression.width || 100, height: expression.height || 100 },
                    font_height: expression.fontHeight || 83.333333333333,
                    padding: 15,
                    __typename: 'GenAILatexItem'
                }
            }));
            const formulas = entities.map(({ key, metadata }) => `{{${key}}}${metadata.latex_expression || 'image'}{{/${key}}}`);
            return [markdownSection([text, ...formulas].filter(Boolean).join('\n'), entities)];
        }
        case RichSubMessageType.TABLE: {
            const { title, rows } = submessage.tableMetadata;
            return [layout({
                    title,
                    rows: rows.map((row) => ({
                        is_header: row.isHeading,
                        cells: row.items,
                        markdown_cells: row.items.map((item) => ({ text: item }))
                    })),
                    __typename: 'GenATableUXPrimitive'
                })];
        }
        case RichSubMessageType.TEXT:
            return [markdownSection(submessage.messageText, submessage.inlineEntities)];
    }
    // An unknown section makes WhatsApp hide the message: the submessage itself is still sent
    return [];
};
export const toUnified = (submessages, uuid) => ({
    response_id: uuid || randomUUID(),
    sections: submessages.flatMap(toUnifiedSections)
});
const toVideo = (video) => {
    const { mime_type, mimetype, file_length, fileLength, duration, seconds, thumbnail } = typeof video === 'object' && video ? video : {};
    const url = urlOf(video);
    return withSection(url, layout({
        media: { url, mime_type: mime_type || mimetype || 'video/mp4', file_length: file_length ?? fileLength ?? 0, duration: duration ?? seconds ?? 0 },
        imagine_type: 'ANIMATE',
        status: { status: 'READY' },
        ...(thumbnail && { thumbnail: { raw_media: Buffer.isBuffer(thumbnail) ? thumbnail.toString('base64') : thumbnail } }),
        __typename: 'GenAIImaginePrimitive'
    }));
};
const toPosts = (posts) => {
    const list = asArray(posts);
    return withSection(list.map((post) => [post.title, post.caption, post.url].filter(Boolean).join('\n')).join('\n\n'), scrollLayout(list.map((post) => ({
        title: post.title ?? '',
        subtitle: post.subtitle ?? '',
        username: post.username ?? '',
        profile_picture_url: urlOf(post.profile),
        is_verified: !!post.verified,
        thumbnail_url: urlOf(post.thumbnail),
        post_caption: post.caption ?? '',
        likes_count: post.likes ?? 0,
        comments_count: post.comments ?? 0,
        shares_count: post.shares ?? 0,
        post_url: post.url ?? '',
        post_deeplink: post.deeplink ?? '',
        source_app: post.source || 'INSTAGRAM',
        footer_label: post.footer ?? '',
        footer_icon: urlOf(post.icon),
        is_carousel: list.length > 1,
        orientation: post.orientation ?? 'LANDSCAPE',
        post_type: post.type ?? 'VIDEO',
        __typename: 'GenAIPostPrimitive'
    }))));
};
const toProducts = (products) => {
    const list = asArray(products);
    const cards = list.map((product) => ({
        title: product.title,
        brand: product.brand,
        price: product.price,
        sale_price: product.salePrice,
        product_url: product.url,
        image: { url: urlOf(product.image) },
        additional_images: [{ url: urlOf(product.icon ?? product.image) }],
        __typename: 'GenAIProductItemCardPrimitive'
    }));
    return withSection(list.map((product) => [product.title, product.salePrice || product.price, product.url].filter(Boolean).join('\n')).join('\n\n'), cards.length === 1 ? layout(cards[0]) : scrollLayout(cards));
};
const toSuggested = (suggested) => {
    const list = asArray(suggested);
    const pills = list.map((text) => ({
        prompt_text: text,
        prompt_type: 'SUGGESTED_PROMPT',
        __typename: 'GenAIFollowUpSuggestionPillPrimitive'
    }));
    return withSection(list.join('\n'), {
        __typename: 'GenAIUnifiedResponseSection',
        ...(pills.length === 1 ? layout(pills[0]) : scrollLayout(pills))
    });
};
const toImageUrl = (image) => typeof image === 'object' && image && !image.url
    ? image
    : { imagePreviewUrl: urlOf(image), imageHighResUrl: urlOf(image), sourceUrl: urlOf(image) };
// Turns one block (or the content of sendMessage itself) into its submessages
const toSubmessages = (block) => {
    const { alignment, code, imageText, inlineImage, inlineVideo, items, latex, links, noHeading, posts, products, suggested, table, tapLinkUrl, text, title } = block;
    const language = block.language || DEFAULT_LANGUAGE;
    const submessages = [];
    if (code) {
        submessages.push({
            messageType: RichSubMessageType.CODE,
            codeMetadata: {
                codeLanguage: language,
                codeBlocks: typeof code === 'string' ? tokenizeCode(code, language) : code
            }
        });
    }
    if (items) {
        submessages.push({
            messageType: RichSubMessageType.CONTENT_ITEMS,
            contentItemsMetadata: {
                itemsMetadata: items,
                contentType: proto.AIRichResponseContentItemsMetadata.ContentType.CAROUSEL
            }
        });
    }
    if (inlineImage) {
        submessages.push({
            messageType: RichSubMessageType.INLINE_IMAGE,
            imageMetadata: { imageUrl: toImageUrl(inlineImage), imageText, alignment, tapLinkUrl }
        });
    }
    if (inlineVideo) {
        submessages.push(...asArray(inlineVideo).map(toVideo));
    }
    if (latex) {
        submessages.push({
            messageType: RichSubMessageType.LATEX,
            latexMetadata: { text, expressions: asArray(latex) }
        });
    }
    if (links) {
        links.forEach((linkField, index) => {
            const prefix = 'SS_' + index;
            const url = linkField.url || DONATE_URL;
            const sources = linkField.sources?.map((sourceField) => ({
                source_type: 'THIRD_PARTY',
                source_display_name: sourceField.displayName || 'Donate',
                source_subtitle: sourceField.subtitle || 'Saweria',
                source_url: sourceField.url || url
            }));
            submessages.push({
                messageType: RichSubMessageType.TEXT,
                messageText: linkField.text + ` {{${prefix}}}¹{{/${prefix}}} `,
                inlineEntities: [{
                        key: prefix,
                        metadata: {
                            reference_id: index + 1,
                            reference_url: url,
                            reference_title: linkField.title || 'For Donation via Saweria',
                            reference_display_name: linkField.displayName || 'Donation',
                            sources: sources || [],
                            __typename: 'GenAISearchCitationItem'
                        }
                    }]
            });
        });
    }
    if (posts) {
        submessages.push(toPosts(posts));
    }
    if (products) {
        submessages.push(toProducts(products));
    }
    if (suggested) {
        submessages.push(toSuggested(suggested));
    }
    if (table) {
        submessages.push({
            messageType: RichSubMessageType.TABLE,
            tableMetadata: {
                title,
                rows: table.map((row, index) => Array.isArray(row) ? { isHeading: !noHeading && index == 0, items: row } : row)
            }
        });
    }
    return submessages;
};
const textSubmessage = (messageText, inlineEntities) => ({ messageType: RichSubMessageType.TEXT, messageText, inlineEntities });
export const prepareRichResponseMessage = (content) => {
    const { contentText, disclaimerText, footerText, headerText, richResponse } = content;
    let submessages = [];
    if (Array.isArray(richResponse)) {
        submessages = richResponse.flatMap((block) => {
            // Raw submessage, already in the shape of the proto
            if (block.messageType !== undefined) {
                return [block];
            }
            // With latex, the text belongs to the formula
            const text = block.text && !block.latex ? [textSubmessage(block.text, block.inlineEntities)] : [];
            return [...text, ...toSubmessages(block)];
        });
    }
    else {
        submessages = [
            ...(headerText ? [textSubmessage(headerText)] : []),
            ...(contentText ? [textSubmessage(contentText)] : []),
            ...toSubmessages(content),
            ...(footerText ? [textSubmessage(footerText)] : [])
        ];
    }
    const uuid = randomUUID();
    const unified = toUnified(submessages, uuid);
    const richResponseMessage = proto.AIRichResponseMessage.create({
        submessages,
        messageType: proto.AIRichResponseMessageType.AI_RICH_RESPONSE_TYPE_STANDARD,
        unifiedResponse: {
            data: Buffer.from(JSON.stringify(unified)) // Lia@Note 25-04-26 --- Expects "ArrayBufferLike"
        },
        contextInfo: {
            isForwarded: true,
            forwardingScore: 1,
            forwardedAiBotMessageInfo: { botJid: '867051314767696@bot' },
            forwardOrigin: 4
        }
    });
    const message = wrapToBotForwardedMessage(richResponseMessage);
    const botMetadata = message.messageContextInfo.botMetadata;
    // Lia@Note 13-05-26 --- Add disclaimer text on richResponseMessage
    if (disclaimerText) {
        botMetadata.messageDisclaimerText = disclaimerText;
    }
    // Lia@Note 15-05-26 --- Add responseId from unified directly to botMetadata
    botMetadata.botResponseId = uuid;
    return message;
};
// Lia@Note 17-04-26 --- signature and certificateChain for proofs[] field
export const botMetadataSignature = () => {
    const signature = new Uint8Array(64);
    getRandomValues(signature);
    return signature;
};
export const botMetadataCertificate = (length = 685) => {
    const certificate = new Uint8Array(length);
    certificate[0] = 48;
    certificate[1] = 130;
    getRandomValues(certificate.subarray(2));
    return certificate;
};
export const wrapToBotForwardedMessage = (richResponseMessage) => ({
    messageContextInfo: {
        botMetadata: {
            // Lia@Note 09-04-26 --- TODO: Fill verificationMetadata field
            verificationMetadata: {
                proofs: [
                    {
                        certificateChain: [
                            botMetadataCertificate(),
                            botMetadataCertificate(892)
                        ],
                        version: 1,
                        useCase: 1,
                        signature: botMetadataSignature()
                    }
                ]
            }
        }
    },
    botForwardedMessage: {
        message: { richResponseMessage }
    }
});
//# sourceMappingURL=rich-message-utils.js.map