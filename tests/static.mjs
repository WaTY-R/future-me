// Serve only real files and directory indexes, like GitHub Pages. No SPA rewrites.
import { createServer } from 'node:http'
import { readdir, readFile } from 'node:fs/promises'
import { extname } from 'node:path'

const types = {
  '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html',
  '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2',
}
const files = new Map()
for (const file of await readdir('dist', { recursive: true, withFileTypes: true })) {
  if (!file.isFile()) continue
  const path = file.parentPath + '/' + file.name
  files.set(path.replaceAll('\\', '/').replace(/^dist\//, '/future-me/'), path)
}

createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost')
  if (files.has(pathname + '/index.html')) {
    return res.writeHead(301, { Location: pathname + '/' }).end()
  }
  const path = files.get(pathname.endsWith('/') ? pathname + 'index.html' : pathname)
  if (!path) return res.writeHead(404).end()
  res.setHeader('Content-Type', types[extname(path)] || 'application/octet-stream')
  res.end(await readFile(path))
}).listen(4178, '127.0.0.1')
