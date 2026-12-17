import type { Book } from '../types/book'
import { BookCard } from './BookCard'

interface BookListProps {
  title: string
  books: Book[]
  emptyText: string
}

export function BookList({ title, books, emptyText }: BookListProps) {
  return (
    <section className="book-section">
      <h2>{title}</h2>
      {books.length === 0 ? (
        <p className="empty">{emptyText}</p>
      ) : (
        <div className="book-list">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </section>
  )
}