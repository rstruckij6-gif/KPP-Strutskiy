import { formatMovieDate } from '@cinemahub/core'

const label = movie => ({ ...movie, dateLabel: formatMovieDate(movie.createdAt) })

export function createHandlers(service) {
  return {
    list(query = '') {
      if (typeof query !== 'string') throw new TypeError('Очікується рядок пошуку')
      return service.list(query).map(label)
    },
    add(data) {
      if (!data || typeof data !== 'object' || Array.isArray(data) ||
          !['title', 'genre', 'showtime'].every(k => typeof data[k] === 'string') ||
          !['number', 'string'].includes(typeof data.duration) ||
          (data.description !== undefined && typeof data.description !== 'string'))
        return { ok: false, error: 'Некоректний тип даних.' }
      const result = service.add(data)
      return result.ok ? { ok: true, movie: label(result.movie) } : result
    },
    remove(id) {
      if (!Number.isSafeInteger(id)) return { ok: false, error: 'Некоректний id.' }
      return service.remove(id)
    }
  }
}
