import type { Book } from '../types/book'
import { BOOK_STATUS_LABELS } from '../types/book'

interface BookCardProps {
  book: Book
}

export function BookCard({ book }: BookCardProps) {
  const progress =
    book.totalPages === 0
      ? 0
      : Math.round((book.currentPage / book.totalPages) * 100)

  return (
    <article className="book-item">
      <div className="book-head">
        <div>
          <strong>{book.title}</strong>
          <span className="book-author"> — {book.author}</span>
        </div>
        <span className={`badge badge-${book.status}`}>
          {BOOK_STATUS_LABELS[book.status]}
        </span>
      </div>

      <div className="book-meta">
        {book.category} · {book.currentPage}/{book.totalPages} стр. ·{' '}
        {progress}%{book.isFavorite && ' · ★ избранное'}
      </div>

      <div className="progress">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      {book.description && <p className="book-description">{book.description}</p>}
    </article>
  )
}