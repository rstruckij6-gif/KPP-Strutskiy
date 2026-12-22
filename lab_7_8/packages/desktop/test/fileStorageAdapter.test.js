import test from 'node:test'
import assert from 'node:assert/strict'
import { FileStorageAdapter } from '../fileStorageAdapter.js'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
function make(t) {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(),'cinemahub-'))
  t.after(() => fs.rmSync(folder, { recursive:true, force:true }))
  return new FileStorageAdapter(path.join(folder,'data','movies.json'))
}
test('Файл відсутній', t => assert.deepEqual(make(t).load(), []))
test('Створення теки й повторне читання', t => {
  const a = make(t)
  a.save([{ id:1 }])
  assert.deepEqual(new FileStorageAdapter(a.file).load(), [{ id:1 }])
})
test('Пошкоджений JSON', t => {
  const a = make(t)
  a.save([])
  fs.writeFileSync(a.file,'{')
  assert.deepEqual(a.load(), [])
})
