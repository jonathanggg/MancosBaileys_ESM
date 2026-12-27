// Firmas XEdDSA (las de WhatsApp) con el Ed25519 nativo de Node.
// libsignal las hace con curve25519-js, en JavaScript puro: varios milisegundos por firma, con el proceso
// detenido. Cada mensaje de grupo recibido se verifica y cada uno enviado se firma.
import { createHash, createPublicKey, generateKeyPairSync, randomInt, verify } from 'crypto';
import * as curve from 'libsignal/src/curve.js';
import { LRUCache } from 'lru-cache';
const P = (1n << 255n) - 19n;
const L = (1n << 252n) + 27742317777372353535851937790883648493n;
const SPKI_ED25519 = Buffer.from('302a300506032b6570032100', 'hex');
const leer = (b) => BigInt('0x' + (Buffer.from(b).reverse().toString('hex') || '0'));
const escribir = (n) => Buffer.from(n.toString(16).padStart(64, '0'), 'hex').reverse();
const mod = (a, m) => ((a % m) + m) % m;
const inverso = (a) => {
    let [r0, r1, s0, s1] = [P, mod(a, P), 0n, 1n];
    while (r1) {
        const q = r0 / r1;
        [r0, r1] = [r1, r0 - q * r1];
        [s0, s1] = [s1, s0 - q * s1];
    }
    return mod(s0, P);
};
/** Clave publica Curve25519 (u) => coordenada y de Ed25519: (u - 1) / (u + 1) */
const aEdwards = (publica32) => {
    const u = leer(publica32) & ((1n << 255n) - 1n);
    return escribir(mod((u - 1n) * inverso(u + 1n), P));
};
const clavePublica = (y, signo) => {
    const der = Buffer.concat([SPKI_ED25519, y]);
    der[der.length - 1] |= signo;
    return createPublicKey({ key: der, format: 'der', type: 'spki' });
};
const sha512 = (...partes) => {
    const h = createHash('sha512');
    for (const p of partes)
        h.update(p);
    return h.digest();
};
/** Misma respuesta que verifySignature de libsignal: true/false, y lanza si los datos no tienen la forma correcta */
export const verifySignature = (pubKey, msg, sig) => {
    if (!(pubKey instanceof Uint8Array) || pubKey.length !== 33 || pubKey[0] !== 5 || !msg || sig?.length !== 64)
        return curve.verifySignature(pubKey, msg, sig);
    const firma = Buffer.from(sig);
    const signo = firma[63] & 128;
    firma[63] &= 127;
    return verify(null, msg, clavePublica(aEdwards(pubKey.subarray(1)), signo), firma);
};
// El signo de la clave publica solo sale de la version en JS: se calcula una vez por clave y se recuerda
const firmantes = new LRUCache({ max: 500 });
export const calculateSignature = (privKey, msg) => {
    if (!(privKey instanceof Uint8Array) || privKey.length !== 32 || !msg)
        return curve.calculateSignature(privKey, msg);
    const id = createHash('sha256').update(privKey).digest('base64');
    const conocido = firmantes.get(id);
    if (!conocido) {
        const firma = curve.calculateSignature(Buffer.from(privKey), msg);
        const publica = curve.getPublicFromPrivateKey(Buffer.from(privKey));
        const signo = firma[63] & 128;
        const y = aEdwards(publica.subarray(publica.length - 32));
        const A = Buffer.from(y);
        A[31] |= signo;
        firmantes.set(id, { A, signo, clave: clavePublica(y, signo) });
        return firma;
    }
    const { A, signo, clave } = conocido;
    // Numero de un solo uso: una clave Ed25519 nueva da r y R = r*B de forma nativa. Con el signo al azar,
    // r queda repartido por igual en todo el rango (sin el, el formato de la clave lo limita a la mitad).
    const { publicKey, privateKey } = generateKeyPairSync('ed25519', {
        publicKeyEncoding: { format: 'der', type: 'spki' },
        privateKeyEncoding: { format: 'der', type: 'pkcs8' }
    });
    const R = Buffer.from(publicKey.subarray(-32));
    let r = recortar(sha512(privateKey.subarray(-32)).subarray(0, 32));
    if (randomInt(2)) {
        R[31] ^= 128;
        r = L - (r % L);
    }
    const h = leer(sha512(R, A, msg));
    const firma = Buffer.concat([R, escribir(mod(r + h * recortar(privKey), L))]);
    if (!verify(null, msg, clave, firma))
        return curve.calculateSignature(Buffer.from(privKey), msg);
    firma[63] |= signo;
    return firma;
};
function recortar(escalar) {
    const e = Buffer.from(escalar);
    e[0] &= 248;
    e[31] = (e[31] & 127) | 64;
    return leer(e);
}
