/**
 * Servidor local simple para el CV
 * Ejecutar: node server.js
 * Luego abrir: http://localhost:3000
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const INDEX = '/cv-leonardo.html';

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.md': 'text/markdown; charset=utf-8',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf'
};

/**
 * Traduce una URL a una ruta dentro de ROOT.
 * Devuelve null si la petición intenta salir del directorio del proyecto
 * (por ejemplo /../../.ssh/id_rsa), que es la parte que importa aquí.
 */
function resolvePath(requestUrl) {
    let pathname;
    try {
        // La base solo sirve para poder parsear; descarta ?query y #hash,
        // que si no acabarían pegados al nombre del archivo.
        pathname = decodeURIComponent(new URL(requestUrl, 'http://localhost').pathname);
    } catch (err) {
        return null;
    }

    if (pathname === '/') pathname = INDEX;

    const filePath = path.resolve(ROOT, '.' + pathname);

    // path.resolve ya normalizó los '..'; comprobamos que siga dentro de ROOT.
    if (filePath !== ROOT && !filePath.startsWith(ROOT + path.sep)) {
        return null;
    }

    return filePath;
}

const server = http.createServer((req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
        res.writeHead(405, { 'Allow': 'GET, HEAD' });
        res.end('Método no permitido');
        return;
    }

    const filePath = resolvePath(req.url);

    if (filePath === null) {
        res.writeHead(403);
        res.end('Acceso denegado');
        return;
    }

    fs.readFile(filePath, (err, content) => {
        if (err) {
            const code = err.code === 'ENOENT' || err.code === 'EISDIR' ? 404 : 500;
            res.writeHead(code);
            res.end(code === 404 ? 'Archivo no encontrado' : 'Error del servidor');
            return;
        }

        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, {
            'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
            'Content-Length': content.length,
            // Es un servidor de desarrollo: sin caché para ver los cambios al recargar
            'Cache-Control': 'no-cache'
        });
        res.end(req.method === 'HEAD' ? undefined : content);
    });
});

server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`\n❌ El puerto ${PORT} ya está en uso.`);
        console.error(`   Prueba con otro: PORT=3001 node server.js\n`);
        process.exit(1);
    }
    throw err;
});

server.listen(PORT, () => {
    console.log(`\n🚀 Servidor iniciado en: http://localhost:${PORT}`);
    console.log(`📄 Abre esa URL en tu navegador para ver el CV`);
    console.log(`📥 Los botones "PDF" y "PNG" funcionarán correctamente\n`);
    console.log(`Presiona Ctrl+C para detener el servidor\n`);
});
