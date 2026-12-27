import { open } from 'node:fs/promises';

// Detecta el tipo de un archivo por sus primeros bytes. Devuelve { ext, mime }, o {} si no lo reconoce.
const HEAD = 4100;
const TYPES = [
    ['jpg', 'image/jpeg', 0, [0xff, 0xd8, 0xff]],
    ['png', 'image/png', 0, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]],
    ['gif', 'image/gif', 0, 'GIF8'],
    ['bmp', 'image/bmp', 0, 'BM'],
    ['tif', 'image/tiff', 0, [0x49, 0x49, 0x2a, 0x00]],
    ['tif', 'image/tiff', 0, [0x4d, 0x4d, 0x00, 0x2a]],
    ['pdf', 'application/pdf', 0, '%PDF-'],
    ['flac', 'audio/flac', 0, 'fLaC'],
    ['amr', 'audio/amr', 0, '#!AMR'],
    ['mid', 'audio/midi', 0, 'MThd'],
    ['mp3', 'audio/mpeg', 0, 'ID3'],
    ['flv', 'video/x-flv', 0, 'FLV\x01'],
    ['mpg', 'video/mpeg', 0, [0x00, 0x00, 0x01, 0xba]],
    ['mpg', 'video/mpeg', 0, [0x00, 0x00, 0x01, 0xb3]],
    ['wmv', 'video/x-ms-wmv', 0, [0x30, 0x26, 0xb2, 0x75, 0x8e, 0x66, 0xcf, 0x11]],
    ['rar', 'application/x-rar-compressed', 0, 'Rar!\x1a\x07'],
    ['7z', 'application/x-7z-compressed', 0, [0x37, 0x7a, 0xbc, 0xaf, 0x27, 0x1c]],
    ['gz', 'application/gzip', 0, [0x1f, 0x8b, 0x08]],
    ['tar', 'application/x-tar', 257, 'ustar'],
    ['exe', 'application/x-msdownload', 0, 'MZ'],
    ['sqlite', 'application/x-sqlite3', 0, 'SQLite format 3\x00']
].map(([ext, mime, at, magic]) => ({ ext, mime, at, magic: Buffer.from(magic, 'latin1') }));
const RIFF = { WEBP: ['webp', 'image/webp'], 'WAVE': ['wav', 'audio/wav'], 'AVI ': ['avi', 'video/x-msvideo'] };
const OFFICE = [
    ['word/', 'docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
    ['xl/', 'xlsx', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'],
    ['ppt/', 'pptx', 'application/vnd.openxmlformats-officedocument.presentationml.presentation'],
    ['AndroidManifest.xml', 'apk', 'application/vnd.android.package-archive'],
    ['META-INF/MANIFEST.MF', 'jar', 'application/java-archive']
];
const has = (b, at, magic) => b.length >= at + magic.length && b.compare(magic, 0, magic.length, at, at + magic.length) === 0;
const text = (b, from, to) => b.toString('latin1', from, to);
const as = (ext, mime) => ({ ext, mime });

// Lee la cabecera y, para los ZIP, también el final: ahí está la lista de archivos que distingue docx, apk, etc.
async function readParts(input) {
    if (Buffer.isBuffer(input) || input instanceof Uint8Array) {
        const b = Buffer.from(input.buffer, input.byteOffset, input.byteLength);
        return { head: b.subarray(0, HEAD), tail: async () => b.subarray(-65536) };
    }
    const file = await open(input, 'r');
    try {
        const read = async (length, position) => {
            const { buffer, bytesRead } = await file.read(Buffer.alloc(length), 0, length, position);
            return buffer.subarray(0, bytesRead);
        };
        const head = await read(HEAD, 0);
        if (!has(head, 0, Buffer.from('PK\x03\x04'))) {
            return { head };
        }
        const { size } = await file.stat();
        const tail = await read(Math.min(65536, size), Math.max(0, size - 65536));
        return { head, tail: async () => tail };
    }
    finally {
        await file.close();
    }
}

function fromFtyp(b) {
    const brand = text(b, 8, 12);
    if (/^(heic|heix|heim|heis|hevc|hevx|mif1|msf1)$/.test(brand))
        return as('heic', 'image/heic');
    if (/^avi[fs]$/.test(brand))
        return as('avif', 'image/avif');
    if (/^(M4A|M4B|M4P|F4A|F4B)/.test(brand))
        return as('m4a', 'audio/mp4');
    if (brand === 'qt  ')
        return as('mov', 'video/quicktime');
    if (brand.startsWith('3g2'))
        return as('3g2', 'video/3gpp2');
    if (brand.startsWith('3gp'))
        return as('3gp', 'video/3gpp');
    return as('mp4', 'video/mp4');
}

/**
 * @param {string|URL|Uint8Array} input ruta del archivo o sus bytes
 * @returns {Promise<{ ext?: string, mime?: string }>}
 */
export async function detectFileType(input) {
    const { head: b, tail } = await readParts(input);
    if (text(b, 0, 4) === 'RIFF') {
        const type = RIFF[text(b, 8, 12)];
        return type ? as(...type) : {};
    }
    if (text(b, 4, 8) === 'ftyp') {
        return fromFtyp(b);
    }
    if (has(b, 0, Buffer.from([0x1a, 0x45, 0xdf, 0xa3]))) {
        return b.includes('webm') ? as('webm', 'video/webm') : as('mkv', 'video/x-matroska');
    }
    if (text(b, 0, 4) === 'OggS') {
        if (b.includes('OpusHead'))
            return as('opus', 'audio/ogg; codecs=opus');
        return b.includes('\x80theora') ? as('ogv', 'video/ogg') : as('ogg', 'audio/ogg');
    }
    if (text(b, 0, 4) === 'PK\x03\x04') {
        const names = await tail();
        const found = OFFICE.find(([name]) => names.includes(name) || b.includes(name));
        return found ? as(found[1], found[2]) : as('zip', 'application/zip');
    }
    for (const { ext, mime, at, magic } of TYPES) {
        if (has(b, at, magic))
            return as(ext, mime);
    }
    // Audio sin cabecera: 0xFFF + capa. ADTS (aac) lleva la capa en 0; MPEG audio (mp3) no
    if (b.length > 1 && b[0] === 0xff && (b[1] & 0xe0) === 0xe0) {
        if ((b[1] & 0xf6) === 0xf0)
            return as('aac', 'audio/aac');
        if ((b[1] & 0x06) !== 0)
            return as('mp3', 'audio/mpeg');
    }
    return {};
}
