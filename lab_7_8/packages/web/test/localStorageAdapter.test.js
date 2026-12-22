import test from 'node:test'
import assert from 'node:assert/strict'
import { LocalStorageAdapter } from '../localStorageAdapter.js'
import { MoviesService } from '@cinemahub/core'
function make(value = null) {
  return new LocalStorageAdapter({getItem: () => value, setItem: (_, v) => { value = v }})
}
test('Порожнє сховище', () => assert.deepEqual(make().load(), []))
test('Збереження і читання', () => {
  const a = make()
  a.save([{id:3}])
  assert.deepEqual(a.load(), [{id:3}])
})
test('Пошкоджений JSON', () => assert.deepEqual(make('{').load(), []))
test('Повторне відкриття через сервіс', () => {
  const adapter = make()
  new MoviesService(adapter).add({ title:'Дюна', genre:'Драма', duration:166, showtime:'19:00' })
  assert.equal(new MoviesService(adapter).list()[0].title, 'Дюна')
})
