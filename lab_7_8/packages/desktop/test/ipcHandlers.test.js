import test from 'node:test'
import assert from 'node:assert/strict'
import { createHandlers } from '../ipcHandlers.js'
import { MoviesService, MemoryStorageAdapter } from '@cinemahub/core'
const make = () => createHandlers(new MoviesService(new MemoryStorageAdapter()))
const film = {title:'Дюна', genre:'Драма', duration:166, showtime:'19:00'}
test('Додавання через IPC та дата', () => {
  const api = make()
  const result = api.add(film)
  assert.ok(result.ok)
  assert.match(api.list()[0].dateLabel, /^\d{2}\.\d{2}\.\d{4}$/)
})
test('Помилкові типи', () => {
  const api = make()
  assert.throws(() => api.list(1), TypeError)
  assert.equal(api.add(null).ok, false)
  assert.equal(api.add({...film,title:2}).ok,false)
  assert.equal(api.remove('1').ok,false)
})
test('Порожня назва', () => assert.equal(make().add({...film,title:' '}).ok,false))
test('Пошук із різним регістром', () => {
  const api = make()
  api.add(film)
  assert.equal(api.list('ДЮ').length,1)
  assert.deepEqual(api.list('xyz'),[])
})
test('Видалення запису', () => {
  const api = make()
  const id = api.add(film).movie.id
  assert.ok(api.remove(id).ok)
  assert.deepEqual(api.list(), [])
})
