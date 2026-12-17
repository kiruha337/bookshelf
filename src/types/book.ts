export type BookStatus = 'planned' | 'reading' | 'finished'

export type BookCategory =
  | 'Программирование'
  | 'Художественная литература'
  | 'Наука'
  | 'Психология'

export interface Book {
  id: string
  title: string
  description: string
  author: string
  category: BookCategory
  status: BookStatus
  totalPages: number
  currentPage: number
  rating: number
  startDate: string
  finishDate: string
  isFavorite: boolean
}

export const BOOK_STATUS_LABELS: Record<BookStatus, string> = {
  planned: 'В планах',
  reading: 'Читаю',
  finished: 'Прочитано',
}