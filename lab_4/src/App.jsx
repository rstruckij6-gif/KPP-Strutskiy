import React, { useState, useEffect } from 'react'
import { initial } from './movies'
import Header from './components/Header'
import MovieForm from './components/MovieForm'
import MovieList from './components/MovieList'

const key = 'cinemahub-movies'
function loadMovies() {
  try {
    const data = JSON.parse(localStorage.getItem(key))
    return Array.isArray(data) ? data : initial
  } catch { return initial }
}

export default function App() {
  const [movies, setMovies] = useState(loadMovies)
  const [query, setQuery] = useState('')
  const [genre, setGenre] = useState('')
  const [warning, setWarning] = useState('')
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(movies))
      setWarning('')
    } catch { setWarning('Не вдалося зберегти зміни у браузері.') }
  }, [movies])

  function add(movie) {
    const item = { ...movie, id: crypto.randomUUID(), watched: false }
    setMovies(old => [item, ...old])
    setQuery('')
    setGenre('')
  }
  function toggle(id) {
    setMovies(old => old.map(m => m.id === id
      ? { ...m, watched: !m.watched } : m))
  }
  function remove(id) {
    setMovies(old => old.filter(m => m.id !== id))
  }
  function changeTime(id, showtime) {
    if (showtime) setMovies(old => old.map(m =>
      m.id === id ? { ...m, showtime } : m))
  }
  return <>
    <Header />
    <main className="container">
      {warning && <p role="alert">{warning}</p>}
      <MovieList movies={movies} query={query} search={setQuery}
        genre={genre} select={setGenre} changeTime={changeTime}
        toggle={toggle} remove={remove} />
      <MovieForm add={add} />
    </main>
    <footer><p>© 2026 CinemaHub. Навчальний проєкт.</p></footer>
  </>
}
