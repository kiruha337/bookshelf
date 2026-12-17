import { useEffect, useState } from 'react'
import { fetchBooksMock } from '../mocks/booksMock'
import type { Book } from '../types/book'
import { PageHeader } from '../components/PageHeader'
import { DashboardStats } from '../components/DashboardStats'
import { BookList } from '../components/BookList'

const TODAY = '2026-09-01'

export function DashboardPage() {
  const [books, setBooks] = useState<Book[]>([])
  const [isLoading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    setLoading(true)
    setError(null)

    fetchBooksMock()
      .then((data) => {
        if (cancelled) return
        setBooks(data)
      })
      .catch(() => {
        if (!cancelled) setError('Не удалось загрузить книги')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  const reading = books.filter((book) => book.status === 'reading')
  const finished = books.filter((book) => book.status === 'finished')
  const planned = books.filter((book) => book.status === 'planned')
  const favorites = books.filter((book) => book.isFavorite)
  const totalPagesRead = books.reduce((sum, book) => sum + book.currentPage, 0)

  return (
    <div className="app">
      <PageHeader
        title="BookShelf"
        subtitle={`Личная библиотека и планы чтения · обзор на ${TODAY}`}
      />

      {isLoading ? (
        <div className="state">Загрузка...</div>
      ) : error ? (
        <div className="state state-error">{error}</div>
      ) : (
        <>
          <section className="intro">
            <h2>Обзор библиотеки</h2>
            <p>
              Здесь собраны книги, которые вы читаете сейчас, уже прочитали или
              только планируете прочитать.
            </p>
          </section>

          <DashboardStats
            totalBooks={books.length}
            readingCount={reading.length}
            finishedCount={finished.length}
            plannedCount={planned.length}
            favoritesCount={favorites.length}
            totalPagesRead={totalPagesRead}
          />

          <BookList
            title="Сейчас читаю"
            books={reading}
            emptyText="Нет книг в процессе чтения"
          />

          <BookList
            title="В планах"
            books={planned}
            emptyText="Список планов пуст"
          />
        </>
      )}
    </div>
  )
}