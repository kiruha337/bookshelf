interface DashboardStatsProps {
  totalBooks: number
  readingCount: number
  finishedCount: number
  plannedCount: number
  favoritesCount: number
  totalPagesRead: number
}

export function DashboardStats({
  totalBooks,
  readingCount,
  finishedCount,
  plannedCount,
  favoritesCount,
  totalPagesRead,
}: DashboardStatsProps) {
  const cards = [
    { label: 'Всего книг', value: totalBooks },
    { label: 'Читаю', value: readingCount },
    { label: 'Прочитано', value: finishedCount },
    { label: 'В планах', value: plannedCount },
    { label: 'Избранное', value: favoritesCount },
    { label: 'Страниц прочитано', value: totalPagesRead },
  ]

  return (
    <section className="stats" aria-label="Сводка по библиотеке">
      {cards.map((card) => (
        <div className="stat-card" key={card.label}>
          <span className="stat-value">{card.value}</span>
          <span className="stat-label">{card.label}</span>
        </div>
      ))}
    </section>
  )
}