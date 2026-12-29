// Lector del formato binario "argo" que WhatsApp usa en las respuestas w:mex cuando la
// sesion se identifica como Android o escritorio (los clientes web reciben JSON).
// Mensaje: 1 byte de banderas, bloques con los textos agrupados por tipo y, al final, el
// nucleo con las longitudes y marcas en el orden de los campos de la consulta.
import { QueryIds } from '../Types/Mex.js';
const NULO = -1;
const AUSENTE = -2;
const INLINE = 1;
const txt = (bloque) => ({ t: 'txt', bloque });
const ID = txt('ID');
const STR = txt('String');
const ENT = { t: 'int' };
const DESC = { t: 'desc' };
const obj = (campos) => ({ t: 'obj', campos: Object.entries(campos) });
const lista = (de) => ({ t: 'lista', de });
const IMAGEN = obj({ id: ID, type: txt('PictureType'), direct_path: STR });
const TEXTO = obj({ id: ID, text: STR, update_time: STR });
const CANAL = obj({
    id: ID,
    state: obj({ type: txt('StateType') }),
    thread_metadata: obj({
        creation_time: STR,
        name: TEXTO,
        picture: IMAGEN,
        preview: IMAGEN,
        description: TEXTO,
        invite: STR,
        handle: STR,
        subscribers_count: STR,
        verification: txt('VerifyState'),
        settings: obj({ reaction_codes: obj({ value: txt('ReactionCodes') }) })
    }),
    viewer_metadata: obj({ mute: txt('MuteSetting'), role: txt('Role') })
});
const ERRORES = lista(obj({
    message: STR,
    locations: lista(obj({ line: ENT, column: ENT })),
    path: lista(ENT),
    extensions: DESC
}));
const ESQUEMAS = {
    [QueryIds.METADATA]: ['xwa2_newsletter', CANAL]
};
class Cursor {
    constructor(buf) {
        this.buf = buf;
        this.pos = 0;
    }
    get fin() {
        return this.pos >= this.buf.length;
    }
    etiqueta() {
        let valor = 0n;
        let desplazo = 0n;
        let byte;
        do {
            if (this.fin) {
                throw new Error('argo: respuesta incompleta');
            }
            byte = this.buf[this.pos++];
            valor |= BigInt(byte & 127) << desplazo;
            desplazo += 7n;
        } while (byte & 128);
        return Number((valor >> 1n) ^ -(valor & 1n));
    }
    // Mira la siguiente marca sin consumirla
    mira() {
        const pos = this.pos;
        const valor = this.etiqueta();
        this.pos = pos;
        return valor;
    }
    bytes(n) {
        if (n < 0 || this.pos + n > this.buf.length) {
            throw new Error('argo: longitud fuera de rango');
        }
        return this.buf.subarray(this.pos, (this.pos += n));
    }
}
const abrir = (contenido) => {
    const buf = Buffer.from(contenido);
    if (buf[0] & INLINE) {
        throw new Error('argo: variante no soportada');
    }
    const c = new Cursor(buf);
    c.pos = 1;
    const partes = [];
    while (!c.fin) {
        partes.push(c.bytes(c.etiqueta()));
    }
    if (!partes.length) {
        throw new Error('argo: respuesta vacia');
    }
    const nucleo = new Cursor(partes.pop());
    // Cada tipo de texto toma el siguiente bloque la primera vez que aparece
    const abiertos = new Map();
    const bloque = (clave) => {
        if (!abiertos.has(clave)) {
            if (!partes.length) {
                throw new Error('argo: falta un bloque');
            }
            abiertos.set(clave, { datos: new Cursor(partes.shift()), vistos: [] });
        }
        return abiertos.get(clave);
    };
    const texto = (clave, n = nucleo.etiqueta()) => {
        const b = bloque(clave);
        if (n < 0) {
            const visto = b.vistos[-n - 4];
            if (visto === undefined) {
                throw new Error('argo: referencia invalida');
            }
            return visto;
        }
        const valor = b.datos.bytes(n).toString('utf8');
        b.vistos.push(valor);
        return valor;
    };
    // Valores que llevan su propio tipo (extensiones de los errores)
    const descrito = () => {
        const tipo = nucleo.etiqueta();
        switch (tipo) {
            case -1: return null;
            case 0: return false;
            case 1: return true;
            case 2: {
                const o = {};
                for (let n = nucleo.etiqueta(); n > 0; n--) {
                    const clave = texto('String');
                    o[clave] = descrito();
                }
                return o;
            }
            case 3: return Array.from({ length: nucleo.etiqueta() }, descrito);
            case 4: return texto('String');
            case 6: return bloque('Int').datos.etiqueta();
            default: throw new Error(`argo: tipo ${tipo} no soportado`);
        }
    };
    const valor = (tipo) => {
        if (tipo.t === 'txt') {
            return texto(tipo.bloque);
        }
        if (tipo.t === 'int') {
            return bloque('Int').datos.etiqueta();
        }
        if (tipo.t === 'desc') {
            return descrito();
        }
        if (tipo.t === 'lista') {
            // Sus elementos no son opcionales: van sin marca
            return Array.from({ length: nucleo.etiqueta() }, () => valor(tipo.de));
        }
        const o = {};
        for (const [nombre, t] of tipo.campos) {
            const v = campo(t);
            if (v !== undefined) {
                o[nombre] = v;
            }
        }
        return o;
    };
    const campo = (tipo) => {
        if (tipo.t === 'int') {
            return valor(tipo);
        }
        const marca = nucleo.mira();
        if (marca === NULO || marca === AUSENTE) {
            nucleo.etiqueta();
            return marca === NULO ? null : undefined;
        }
        if ((tipo.t === 'obj' || tipo.t === 'desc') && nucleo.etiqueta() !== 0) {
            throw new Error('argo: la respuesta no coincide con la consulta');
        }
        return valor(tipo);
    };
    return { nucleo, campo };
};
/** Convierte una respuesta argo en el mismo objeto { data, errors } que llega en JSON. */
export const decodeArgo = (contenido, queryId, dataPath) => {
    const { nucleo, campo } = abrir(contenido);
    const [nombre, esquema] = ESQUEMAS[queryId] || [dataPath, null];
    // data: { <consulta>: null } trae solo la lista de errores, sea cual sea la consulta
    let dato = null;
    const marcaData = nucleo.etiqueta();
    if (marcaData === 0) {
        if (nucleo.mira() < 0) {
            nucleo.etiqueta();
        }
        else if (esquema) {
            dato = campo(esquema);
        }
        else {
            // Consulta sin esquema conocido: salio bien, pero solo se puede rescatar el canal
            const id = Buffer.from(contenido).toString('latin1').match(/\d{15,20}@newsletter/)?.[0];
            return { data: { [nombre]: { id } }, partial: true };
        }
    }
    return { data: { [nombre]: dato }, errors: campo(ERRORES) || undefined };
};
//# sourceMappingURL=argo.js.map
