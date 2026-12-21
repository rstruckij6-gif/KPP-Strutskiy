import React, { useState } from 'react'
import styled from 'styled-components'

const Panel = styled.form`
  display:grid; grid-template-columns:1fr 1fr 1.3fr; gap:12px;
  background:#20314b; padding:20px; margin-top:24px; border-radius:4px;
  label { display:grid; min-width:0; gap:4px }
  h2,p { grid-column:1/-1; margin:0 }
  div { display:grid; grid-template-columns:1fr 1fr; gap:10px }
  > label:last-of-type { grid-column:1/3 }
  button { align-self:end }
  @media(max-width:800px) {
    &, div { grid-template-columns:100% }
    > label:last-of-type { grid-column:auto }
  }
`
const empty = { title:'', genre:'', duration:'', showtime:'', description:'' }
const genres = ['Драма','Комедія','Фантастика','Пригоди','Наукова фантастика','Трилер',
  'Бойовик','Фентезі','Анімація','Жахи','Документальний','Інше']

export default function MovieForm({ add }) {
  const [form, setForm] = useState(empty)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  function field(name) {
    return { value:form[name], onChange:e => {
      setForm({ ...form, [name]:e.target.value })
      setError('')
      setSuccess(false)
    }}
  }
  function submit(e) {
    e.preventDefault()
    setSuccess(false)
    if (Object.values(form).some(v => !v.trim()))
      return setError('Заповніть усі поля.')
    const duration = Number(form.duration)
    if (!Number.isSafeInteger(duration) || duration < 1)
      return setError('Вкажіть цілу кількість хвилин понад нуль.')
    add({ ...form, duration, title:form.title.trim(),
      description:form.description.trim() })
    setForm(empty)
    setSuccess(true)
  }
  return <Panel onSubmit={submit} noValidate>
    <h2>Новий фільм</h2>
    <label>Назва<input {...field('title')} placeholder="Назва фільму" /></label>
    <label>Жанр<select {...field('genre')}>
      <option value="">Оберіть жанр</option>
      {genres.map(g => <option key={g}>{g}</option>)}
    </select></label>
    <div>
      <label>Тривалість, хв<input type="number" min="1"
        {...field('duration')} placeholder="120" /></label>
      <label>Час сеансу<input type="time" {...field('showtime')} /></label>
    </div>
    <label>Опис<textarea {...field('description')} rows="2"
      placeholder="Коротко про сюжет" /></label>
    <button>＋ Додати фільм</button>
    {error && <p role="alert">{error}</p>}
    {success && <p role="status">Фільм додано.</p>}
  </Panel>
}
