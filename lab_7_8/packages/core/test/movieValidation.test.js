import test from 'node:test'
import assert from 'node:assert/strict'
import { validateTitle, validateMovie, MAX_TITLE_LENGTH, ERROR_EMPTY, ERROR_TOO_LONG } from '@cinemahub/core'

test('Назва з пробілами по краях', () => assert.ok(validateTitle(' Дюна ').isValid))
test('Порожня назва', () => assert.equal(validateTitle('').error, ERROR_EMPTY))
test('Лише пробіли', () => assert.equal(validateTitle('  ').error, ERROR_EMPTY))
test('Назва не є рядком', () => assert.equal(validateTitle(25).isValid, false))
test('Гранична довжина після trim', () =>
  assert.ok(validateTitle(' ' + 'Я'.repeat(MAX_TITLE_LENGTH) + ' ').isValid))
test('Перевищення межі на один символ', () =>
  assert.equal(validateTitle('Я'.repeat(MAX_TITLE_LENGTH + 1)).error, ERROR_TOO_LONG))
test('Некоректні жанр, тривалість і час', () => {
  const film = { title:'Дюна', genre:'Драма', duration:166, showtime:'19:00' }
  for (const patch of [{ genre:' ' }, { duration:0 }, { duration:1.5 }, { showtime:'24:00' }])
    assert.equal(validateMovie({ ...film, ...patch }).isValid, false)
})
