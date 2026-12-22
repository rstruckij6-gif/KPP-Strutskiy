import http from 'node:http'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'

const core = import.meta.resolve('@cinemahub/core')
const files = new Map()
for (const name of ['index.html', 'style.css', 'script.js', 'localStorageAdapter.js'])
  files.set('/' + name, new URL(name, import.meta.url))
files.set('/', files.get('/index.html'))
for (const name of ['index.js', 'movieValidation.js', 'movieUtils.js',
  'storageAdapter.js', 'moviesService.js'])
  files.set('/node_modules/@cinemahub/core/' + name, new URL(name, core))

export function createServer() {
  return http.createServer(async (req, res) => {
    const file = files.get(req.url.split('?')[0])
    if (!file || !['GET','HEAD'].includes(req.method)) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
      return res.end('Не знайдено')
    }
    try {
      const bytes = await readFile(file)
      const type = { html: 'text/html', css: 'text/css', js: 'text/javascript' }
      res.writeHead(200, {
        'Content-Type': type[file.pathname.split('.').pop()] + '; charset=utf-8',
        'Cache-Control': 'no-store'
      })
      res.end(bytes)
    } catch { res.writeHead(500).end() }
  })
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  createServer().listen(3000, 'localhost', () => console.log('http://localhost:3000'))
