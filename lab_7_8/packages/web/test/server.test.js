import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from '../server.js'
import { before, after } from 'node:test'
import http from 'node:http'
const server = createServer()
before(() => new Promise(resolve => server.listen(0, '127.0.0.1', resolve)))
after(() => server.close())
function get(path) {
  return new Promise((resolve, reject) => {
    http.get({ host:'127.0.0.1', port:server.address().port, path }, res => {
      let body = ''
      res.setEncoding('utf8')
      res.on('data', data => { body += data })
      res.on('end', () => resolve({ status:res.statusCode, body }))
    }).on('error', reject)
  })
}
test('Дозволені файли', async () => {
  assert.match((await get('/')).body, /CinemaHub Web/)
  for (const url of ['/script.js','/style.css','/node_modules/@cinemahub/core/index.js'])
    assert.equal((await get(url)).status, 200)
})
test('Службові файли закрито', async () => {
  for (const path of ['/server.js','/package.json','/node_modules/@cinemahub/core/package.json'])
    assert.deepEqual(await get(path), { status:404, body:'Не знайдено' })
})
test('Шлях за межі каталогу відхилено', async () => {
  for (const path of ['/../package.json','/%2e%2e/server.js','/node_modules/@cinemahub/core/../index.js'])
    assert.equal((await get(path)).status, 404)
})
