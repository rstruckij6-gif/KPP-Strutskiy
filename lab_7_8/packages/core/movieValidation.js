export const MAX_TITLE_LENGTH = 500
export const ERROR_EMPTY = 'Введіть назву фільму.'
export const ERROR_TOO_LONG = `Назва фільму не повинна перевищувати ${MAX_TITLE_LENGTH} символів.`

const invalid = error => ({ isValid: false, error })
const valid = () => ({ isValid: true, error: '' })

export function validateTitle(text) {
  if (typeof text !== 'string' || !text.trim()) return invalid(ERROR_EMPTY)
  if (Array.from(text.trim()).length > MAX_TITLE_LENGTH) return invalid(ERROR_TOO_LONG)
  return valid()
}

export function validateMovie(movie) {
  const result = validateTitle(movie?.title)
  if (!result.isValid) return result
  if (typeof movie.genre !== 'string' || !movie.genre.trim())
    return invalid('Введіть жанр фільму.')
  if (!['string', 'number'].includes(typeof movie.duration) ||
      !/^\d+$/.test(String(movie.duration).trim()) ||
      Number(movie.duration) < 1 || Number(movie.duration) > 9999)
    return invalid('Тривалість має бути цілим числом від 1 до 9999 хвилин.')
  if (typeof movie.showtime !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(movie.showtime))
    return invalid('Вкажіть час сеансу у форматі ГГ:ХХ.')
  if (movie.description !== undefined && typeof movie.description !== 'string')
    return invalid('Опис має бути текстом.')
  return valid()
}
