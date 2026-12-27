/**
 * Crea un ZIP sin comprimir (el contenido de un paquete de stickers ya es WebP).
 * @param {{ name: string, data: Uint8Array }[]} files
 * @returns {Promise<Buffer>}
 */
export async function createZip(files) {
    // Se carga al usarse: solo hace falta para enviar paquetes de stickers
    const { zipSync } = await import('fflate');
    const zip = zipSync(Object.fromEntries(files.map(({ name, data }) => [name, data])), { level: 0 });
    return Buffer.from(zip.buffer, zip.byteOffset, zip.byteLength);
}
