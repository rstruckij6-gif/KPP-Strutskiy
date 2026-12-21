import React from 'react'
import styled from 'styled-components'
import MovieItem from './MovieItem'

const Grid = styled.div`
  display:grid; gap:20px; grid-template-columns:repeat(3,minmax(0,1fr));
  @media(max-width:768px) { grid-template-columns:1fr 1fr }
  @media(max-width:480px) { grid-template-columns:100% }
`
const Filters = styled.div`
  display:flex; gap:12px; margin:16px 0;
  select { max-width:260px }
  @media(max-width:600px) { flex-direction:column; select { max-width:none } }
`
const tags = m => m.genre.toLowerCase().split(',').map(g => g.trim())

export default function MovieList({ movies, query, search, genre,
  select, toggle, remove, changeTime }) {
  const genres = [...new Set(movies.flatMap(tags))].sort()
  const active = genres.includes(genre) ? genre : ''
  const visible = movies.filter(m =>
    m.title.toLowerCase().includes(query.trim().toLowerCase()) &&
    (!active || tags(m).includes(active)))
  const seen = movies.filter(m => m.watched).length
  return <section id="movies">
    <h2>Зараз у кіно</h2>
    <p>Усього фільмів: {movies.length} · Переглянуто: {seen}</p>
    <Filters>
      <input type="search" placeholder="Пошук за назвою"
        aria-label="Пошук за назвою" value={query}
        onChange={e => search(e.target.value)} />
      <select aria-label="Жанр фільму" value={active}
        onChange={e => select(e.target.value)}>
        <option value="">Усі жанри</option>
        {genres.map(g => <option key={g} value={g}>
          {g[0].toUpperCase() + g.slice(1)}</option>)}
      </select>
    </Filters>
    {!visible.length && <p>{movies.length ? 'Збігів немає.'
      : 'Афіша порожня. Додайте перший фільм!'}</p>}
    <Grid>
      {visible.map(movie => <MovieItem key={movie.id} movie={movie}
        toggle={toggle} remove={remove} changeTime={changeTime} />)}
    </Grid>
  </section>
}
