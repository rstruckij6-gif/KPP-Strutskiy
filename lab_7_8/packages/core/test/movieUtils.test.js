import test from 'node:test'
import assert from 'node:assert/strict'
import { createMovie, formatMovieDate, sortMoviesByDate, filterMoviesByQuery, sanitizeMovies } from '@cinemahub/core'

const film = { title:' Дюна ', genre:'Драма', duration:'166', showtime:'20:00' }
const a = createMovie(film, 1, '2026-01-01T12:00:00')
const b = createMovie({ ...film, title:'Аватар' }, 2, '2026-01-02T12:00:00')
test('Нормалізація полів', () => {
  assert.equal(a.title, 'Дюна')
  assert.equal(a.duration, 166)
})
test('Формат дати', () => assert.equal(formatMovieDate(a.createdAt), '01.01.2026'))
test('Невідома дата', () => assert.equal(formatMovieDate('abc'), ''))
test('Сортування не змінює оригінал', () => {
  const source = [a,b]
  assert.deepEqual(sortMoviesByDate(source), [b,a])
  assert.deepEqual(source, [a,b])
})
test('Пошук незалежно від регістру', () => {
  assert.deepEqual(filterMoviesByQuery([a,b], ' ДЮн '), [a])
  assert.equal(filterMoviesByQuery([a,b], 'драм').length, 2)
})
test('Відкидання некоректних і повторних записів', () =>
  assert.deepEqual(sanitizeMovies([null, {}, a, a, { ...b, title:'' }]), [a]))
