import { validateMovie } from './movieValidation.js'

export function createMovie(input, id, createdAt) {
  return {
    id, createdAt, title: input.title.trim(), genre: input.genre.trim(),
    duration: Number(input.duration), showtime: input.showtime,
    description: (input.description ?? '').trim()
  }
}

export function formatMovieDate(value) {
  if (typeof value !== 'string' && typeof value !== 'number') return ''
  const d = new Date(value)
  if (!Number.isFinite(d.getTime())) return ''
  const pad = n => String(n).padStart(2, '0')
  return [pad(d.getDate()), pad(d.getMonth() + 1), d.getFullYear()].join('.')
}

export function sortMoviesByDate(movies) {
  return [...movies].sort((a, b) =>
    Date.parse(b.createdAt) - Date.parse(a.createdAt) || b.id - a.id)
}

export function filterMoviesByQuery(movies, query = '') {
  const q = query.trim().toLowerCase()
  return movies.filter(m => [m.title, m.genre, m.description].some(
    text => text.toLowerCase().includes(q)))
}

export function sanitizeMovies(data) {
  if (!Array.isArray(data)) return []
  const ids = new Set()
  const clean = []
  for (const m of data) {
    if (!Number.isSafeInteger(m?.id) || m.id < 1 || ids.has(m.id)) continue
    if (typeof m.createdAt !== 'string' || !formatMovieDate(m.createdAt)) continue
    if (!validateMovie(m).isValid) continue
    clean.push(createMovie(m, m.id, m.createdAt))
    ids.add(m.id)
  }
  return clean
}
