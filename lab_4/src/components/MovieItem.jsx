import React, { useState } from 'react'
import styled from 'styled-components'

const Card = styled.article`
  padding:20px; border-radius:4px; min-width:0; overflow-wrap:anywhere;
  background:${p => p.$seen ? '#154344' : '#20314b'};
  h3 { color:#38d9cf; margin:0 0 10px }
  p { margin:5px 0; color:#d2e0ef }
  div,label { display:flex; align-items:center; gap:6px; flex-wrap:wrap }
  div { margin-top:14px; justify-content:space-between }
  button { background:none; color:#ffb1ae; padding:4px 0; width:auto }
  button:hover { text-decoration:underline }
  input[type=time] { width:120px; padding:4px }
  summary { cursor:pointer; color:#38d9cf }
`
export default function MovieItem({ movie, toggle, remove, changeTime }) {
  const { id, title, genre, duration, showtime, description, watched } = movie
  const [time, setTime] = useState(showtime)
  return <Card $seen={watched}>
    <h3>{title}</h3>
    <p>Жанр: {genre}</p>
    <p>Тривалість: {duration} хв</p>
    <label>Сеанс:
      <input type="time" value={time} required
        onChange={e => {
          setTime(e.target.value)
          changeTime(id, e.target.value)
        }}
        onBlur={() => !time && setTime(showtime)}
        onKeyDown={e => { if (e.key === 'Enter') e.target.blur() }} />
    </label>
    {description && <details><summary>Опис</summary>{description}</details>}
    <div>
      <label><input type="checkbox" checked={watched}
        onChange={() => toggle(id)} />Переглянуто</label>
      <button onClick={() => remove(id)}>Видалити</button>
    </div>
  </Card>
}
