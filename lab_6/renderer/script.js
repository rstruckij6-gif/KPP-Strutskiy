const byId = id => document.getElementById(id)
const form = byId('movieForm')
const list = byId('moviesList')
const addButton = byId('addMovieButton')
let movies = []
let busy = true

function showMessage(text, error = false) {
  byId('message').textContent = text
  byId('message').classList.toggle('error', error)
}

async function save(next, message) {
  if (busy) return false
  busy = true
  addButton.disabled = true
  list.inert = true
  try {
    if (!await window.moviesAPI.saveMovies(next)) throw new Error('Запис не виконано')
    movies = next
    renderMovies()
    showMessage(message)
    return true
  } catch (error) {
    renderMovies()
    showMessage('Не вдалося зберегти зміни у файл movies.json.', true)
    return false
  } finally {
    busy = false
    list.inert = false
    addButton.disabled = false
  }
}

function renderMovies() {
  list.replaceChildren()
  byId('empty').hidden = movies.length > 0
  const count = movies.filter(movie => movie.watched).length
  byId('stats').textContent = 'Усього фільмів: ' + movies.length + ' · Переглянуто: ' + count

  for (const movie of movies) {
    const item = document.createElement('li')
    item.className = movie.watched ? 'movie-item watched' : 'movie-item'
    const info = document.createElement('span')
    info.className = 'movie-text'
    const title = document.createElement('strong')
    title.textContent = movie.title
    const details = document.createElement('span')
    details.className = 'details'
    details.textContent = movie.genre + ' · ' + movie.duration + ' хв · Сеанс о ' + movie.showtime
    info.append(title, details, movie.description)

    const label = document.createElement('label')
    label.className = 'check'
    const check = document.createElement('input')
    check.type = 'checkbox'
    check.checked = movie.watched
    check.addEventListener('change', () => {
      const next = movies.map(m => m.id === movie.id ? { ...m, watched: check.checked } : m)
      save(next, 'Статус перегляду збережено.')
    })
    label.append(check, 'Переглянуто')

    const button = document.createElement('button')
    button.className = 'delete-button'
    button.textContent = 'Видалити'
    button.addEventListener('click', () => {
      save(movies.filter(m => m.id !== movie.id), 'Фільм видалено.')
    })
    item.append(info, label, button)
    list.append(item)
  }
}

async function addMovie() {
  if (busy) return
  const title = byId('movieInput').value.trim()
  const genre = byId('genre').value.trim()
  const duration = Number(byId('duration').value)
  const showtime = byId('showtime').value
  const description = byId('description').value.trim()
  if (!title) return showMessage('Будь ласка, введіть назву фільму.', true)
  if (!genre) return showMessage('Введіть жанр фільму.', true)
  if (!Number.isInteger(duration) || duration < 1 || duration > 9999)
    return showMessage('Введіть цілу кількість хвилин від 1 до 9999.', true)
  if (!showtime) return showMessage('Вкажіть час сеансу.', true)
  const movie = { id: crypto.randomUUID(), title, genre, duration, showtime,
    description, watched: false }
  if (await save([...movies, movie], 'Фільм успішно додано та збережено у файл.')) {
    form.reset()
    byId('movieInput').focus()
  }
}

// Подія submit спрацьовує для кнопки та клавіші Enter.
form.addEventListener('submit', event => {
  event.preventDefault()
  addMovie()
})

window.addEventListener('DOMContentLoaded', async () => {
  try {
    movies = await window.moviesAPI.loadMovies()
    renderMovies()
    busy = false
    addButton.disabled = false
  } catch (error) {
    showMessage('Не вдалося завантажити афішу. Запустіть програму через npm start.', true)
  }
})
