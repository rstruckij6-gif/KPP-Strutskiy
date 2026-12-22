import test from 'node:test'
import assert from 'node:assert/strict'
import { MoviesService, MemoryStorageAdapter } from '@cinemahub/core'

const make = () => new MoviesService(new MemoryStorageAdapter())
const film = { title:'Дюна', genre:'Драма', duration:166, showtime:'19:00' }
test('Додавання і читання', () => {
  const s = make()
  assert.deepEqual(s.list(), [/* порожньо */])
  const result = s.add(film)
  assert.deepEqual(s.list(), [result.movie])
})
test('Відмова без запису', () => {
  const s = make()
  assert.equal(s.add({ ...film, title:' ' }).ok, false)
  assert.equal(s.list().length, 0)
})
test('Унікальні id і порядок', () => {
  const s = make()
  const ids = Array.from({length:10}, () => s.add(film).movie.id)
  assert.equal(new Set(ids).size, 10)
  assert.deepEqual(s.list().map(m => m.id), ids.reverse())
})
test('Видалення', () => {
  const s = make()
  assert.ok(s.remove(s.add(film).movie.id).ok)
  assert.deepEqual(s.list(), [])
})
test('Відсутній запис', () => assert.equal(make().remove(55).ok, false))
