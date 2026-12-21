// Перевірка полів перед створенням запису.
export function validate(form) {
  if (!form.title.trim()) return 'Введіть назву фільму.'
  if (!form.genre.trim()) return 'Введіть жанр фільму.'
  const minutes = form.duration.trim()
  if (!/^\d+$/.test(minutes) || Number(minutes) < 1 || Number(minutes) > 9999)
    return 'Вкажіть тривалість від 1 до 9999 хвилин.'
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(form.showtime.trim()))
    return 'Введіть час сеансу у форматі ГГ:ХХ, наприклад 18:30.'
  return ''
}

export function createMovie(form, id) {
  return {
    id, title: form.title.trim(), genre: form.genre.trim(),
    duration: Number(form.duration), showtime: form.showtime.trim(),
    description: form.description.trim(), watched: false
  }
}

export const toggle = (list, id) => list.map(movie =>
  movie.id === id ? { ...movie, watched: !movie.watched } : movie)

export const remove = (list, id) => list.filter(movie => movie.id !== id)
