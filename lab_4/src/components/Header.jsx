import React from 'react'

export default function Header() {
  function showMovies() {
    document.getElementById('movies').scrollIntoView({ behavior:'smooth' })
  }
  return <>
    <header className="header">
    <h1>CinemaHub</h1>
    <p>Зручний сервіс для перегляду кіноафіші</p>
    </header>
    <section className="intro">
    <h2>Ласкаво просимо до CinemaHub!</h2>
    <p>Дізнавайся про нові фільми, переглядай 
                    розклад сеансів та обирай улюблене кіно.</p>
    <button onClick={showMovies}>Переглянути сеанси</button>
    </section>
    <section className="features">
    <h2>Можливості застосунку</h2>
    <ul>
    <li>Перегляд афіші кінотеатрів</li>
    <li>Пошук фільмів за жанром</li>
    <li>Перегляд розкладу сеансів</li>
    <li>Інформація про фільми</li>
    <li>Зручний перегляд зі смартфона</li>
    </ul>
    </section>
  </>
}
