import { createServer } from 'node:http';
import { readFile, watch } from 'node:fs';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, dist } from './build.mjs';
import { base } from '../src/page.mjs';

const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.xml': 'application/xml; charset=utf-8' };
export function startServer(port = 4173) {
  const directory = resolve(dist) + sep;
  return createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/favicon.ico') {
      res.writeHead(302, { Location: `${base}media/favicon-32.png` }).end();
      return;
    }
    if (url.pathname === '/' || url.pathname === base.slice(0, -1)) {
      res.writeHead(302, { Location: base + url.search }).end();
      return;
    }
    const file = url.pathname.startsWith(base) ? resolve(dist, url.pathname.slice(base.length) + (url.pathname.endsWith('/') ? 'index.html' : '')) : '';
    if (!file.startsWith(directory) || !mime[extname(file)]) {
      res.writeHead(404).end('Not found');
      return;
    }
    readFile(file, (error, data) => {
      if (error) res.writeHead(404).end('Not found');
      else res.writeHead(200, { 'Content-Type': mime[extname(file)], 'Cache-Control': 'no-store' }).end(req.method === 'HEAD' ? undefined : data);
    });
  }).listen(port, '127.0.0.1');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const dev = process.argv.includes('--watch');
  if (dev) await build();
  const port = Number(process.env.PORT || 4173);
  const server = startServer(port);
  server.on('listening', () => console.log(`NeXus website: http://127.0.0.1:${server.address().port}${base}`));
  if (dev) {
    let timer;
    let queue = Promise.resolve();
    for (const folder of ['../src/', '../public/']) watch(new URL(folder, import.meta.url), { recursive: true }, () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        queue = queue.then(async () => {
          // Reload the running build process so edited content modules aren't cached.
          const { execFile } = await import('node:child_process');
          const { promisify } = await import('node:util');
          try { console.log((await promisify(execFile)(process.execPath, [fileURLToPath(new URL('./build.mjs', import.meta.url))])).stdout.trim()); }
          catch (error) { console.error(error.stderr || error.message); }
        });
      }, 120);
    });
  }
}
