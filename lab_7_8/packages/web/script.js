import { MoviesService, formatMovieDate } from '@cinemahub/core'
import { LocalStorageAdapter } from './localStorageAdapter.js'

const service = new MoviesService(new LocalStorageAdapter())
const dateLabel = movie => formatMovieDate(movie.createdAt)

const form = document.querySelector('#movieForm')
const button = document.querySelector('#addMovieButton')
const search = document.querySelector('#search')
const list = document.querySelector('#moviesList')
const empty = document.querySelector('#empty')
const message = document.querySelector('#message')
let request = 0

function notify(text, error = false) {
  message.textContent = text
  message.classList.toggle('error', error)
}

function card(movie) {
  const item = document.createElement('li')
  item.className = 'movie-item'
  const info = document.createElement('div')
  info.className = 'movie-content'
  const title = document.createElement('strong')
  title.textContent = movie.title
  const details = document.createElement('span')
  details.className = 'details'
  details.textContent = movie.genre + ' · ' + movie.duration + ' хв · Сеанс о ' + movie.showtime
  const date = document.createElement('span')
  date.className = 'movie-date'
  date.textContent = 'Додано ' + dateLabel(movie)
  info.append(title, details, movie.description, date)
  const remove = document.createElement('button')
  remove.textContent = 'Видалити'
  remove.className = 'delete-button'
  remove.onclick = () => change(() => service.remove(movie.id), false)
  item.append(info, remove)
  return item
}

async function render() {
  const current = ++request
  try {
    const movies = await service.list(search.value)
    if (current !== request) return
    list.replaceChildren(...movies.map(card))
    document.querySelector('#stats').textContent = 'Фільмів у списку: ' + movies.length
    empty.hidden = movies.length > 0
    empty.textContent = search.value ? 'Збігів немає.' : 'Фільмів поки немає. Додайте перший!'
  } catch {
    notify('Не вдалося прочитати афішу.', true)
  }
}

async function change(action, adding) {
  button.disabled = true
  list.inert = true
  try {
    const result = await action()
    if (!result.ok) return notify(result.error, true)
    if (adding) {
      form.reset()
      search.value = ''
      form.elements.title.focus()
    }
    notify(adding ? 'Фільм додано та збережено.' : 'Фільм видалено.')
    await render()
  } catch {
    notify('Не вдалося зберегти зміни.', true)
  } finally {
    list.inert = false
    button.disabled = false
  }
}

form.onsubmit = event => {
  event.preventDefault()
  const movie = Object.fromEntries(new FormData(form))
  change(() => service.add(movie), true)
}
search.oninput = render
render().then(() => { button.disabled = false })
