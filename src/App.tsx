import { mockBooks } from './data/mockBooks'
import { BOOK_STATUS_LABELS } from './types/book'
import type { Book } from './types/book'
import './App.css'

const TODAY = '2026-09-01'

function getProgressPercent(book: Book): number {
  if (book.totalPages === 0) return 0
  return Math.round((book.currentPage / book.totalPages) * 100)
}

export default function App() {
  const totalBooks = mockBooks.length
  const reading = mockBooks.filter((b) => b.status === 'reading')
  const finished = mockBooks.filter((b) => b.status === 'finished')
  const planned = mockBooks.filter((b) => b.status === 'planned')
  const favorites = mockBooks.filter((b) => b.isFavorite)
  const totalPagesRead = mockBooks.reduce((sum, b) => sum + b.currentPage, 0)

  return (
    <div className="app">
      <header className="header">
        <h1>BookShelf</h1>
        <p className="subtitle">
          Личная библиотека и планы чтения · обзор на {TODAY}
        </p>
      </header>

      <section className="stats">
        <div className="stat-card">
          <span className="stat-value">{totalBooks}</span>
          <span className="stat-label">Всего книг</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{reading.length}</span>
          <span className="stat-label">Читаю</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{finished.length}</span>
          <span className="stat-label">Прочитано</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{planned.length}</span>
          <span className="stat-label">В планах</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{favorites.length}</span>
          <span className="stat-label">Избранное</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{totalPagesRead}</span>
          <span className="stat-label">Страниц прочитано</span>
        </div>
      </section>

      <section>
        <h2>Сейчас читаю</h2>
        {reading.length === 0 ? (
          <p className="empty">Нет книг в процессе чтения</p>
        ) : (
          <ul className="book-list">
            {reading.map((book) => {
              const percent = getProgressPercent(book)
              return (
                <li key={book.id} className="book-item">
                  <div className="book-head">
                    <div>
                      <strong>{book.title}</strong>
                      <span className="book-author"> — {book.author}</span>
                    </div>
                    <span className="badge">
                      {BOOK_STATUS_LABELS[book.status]}
                    </span>
                  </div>
                  <div className="book-meta">
                    {book.category} · {book.currentPage}/{book.totalPages} стр. ·{' '}
                    {percent}%
                  </div>
                  <div className="progress">
                    <div
                      className="progress-fill"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </section>

      <section>
        <h2>В планах</h2>
        {planned.length === 0 ? (
          <p className="empty">Список планов пуст</p>
        ) : (
          <ul className="book-list">
            {planned.map((book) => (
              <li key={book.id} className="book-item">
                <div className="book-head">
                  <div>
                    <strong>{book.title}</strong>
                    <span className="book-author"> — {book.author}</span>
                  </div>
                  <span className="badge badge-planned">
                    {BOOK_STATUS_LABELS[book.status]}
                  </span>
                </div>
                <div className="book-meta">
                  {book.category} · {book.totalPages} стр.
                  {book.isFavorite && ' · ★ избранное'}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}