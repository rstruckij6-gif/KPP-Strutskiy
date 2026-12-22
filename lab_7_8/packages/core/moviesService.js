import { validateMovie } from './movieValidation.js'
import { createMovie, sanitizeMovies, filterMoviesByQuery, sortMoviesByDate } from './movieUtils.js'

export class MoviesService {
  constructor(adapter) { this.adapter = adapter }

  list(query = '') {
    const movies = sanitizeMovies(this.adapter.load())
    return sortMoviesByDate(filterMoviesByQuery(movies, query))
  }

  add(input) {
    const result = validateMovie(input)
    if (!result.isValid) return { ok: false, error: result.error }
    const movies = this.list()
    const now = Date.now()
    const ids = new Set(movies.map(m => m.id))
    let id = now
    while (ids.has(id)) id++
    const movie = createMovie(input, id, new Date(now).toISOString())
    this.adapter.save([...movies, movie])
    return { ok: true, movie }
  }

  remove(id) {
    const movies = this.list()
    const next = movies.filter(m => m.id !== id)
    if (movies.length === next.length) return { ok: false, error: 'Фільм не знайдено.' }
    this.adapter.save(next)
    return { ok: true }
  }
}
