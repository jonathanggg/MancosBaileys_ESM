// Miembros de un grupo que eligieron no ver los mensajes de este bot.
// La app registra una función (jidDelGrupo) => Set con la parte de usuario de sus LID y números, o null.
// relayMessage no les entrega la llave del grupo y sendMessagesAgain ignora sus peticiones de reenvío.
let resolver = null;
export const setHiddenRecipients = (fn) => { resolver = typeof fn === 'function' ? fn : null; };
export const getHiddenRecipients = (jid) => {
    try {
        const set = resolver?.(jid);
        return set?.size ? set : null;
    }
    catch {
        return null;
    }
};
// Marca dentro de sender-key-memory: "la llave actual se creó cuando este usuario ya estaba oculto".
// Si esa memoria se borra, la marca se pierde y la llave se vuelve a cambiar, que es lo seguro.
export const HIDDEN_MARK = 'hidden:';
