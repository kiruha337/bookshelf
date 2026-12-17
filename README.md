# BookShelf

Учебное web-приложение для учёта личной библиотеки и планов чтения.
React + TypeScript + Vite.

## Стек

- React
- TypeScript
- Vite
- CSS
- локальные mock-данные

## Запуск

    npm install
    npm run dev

Откройте http://localhost:5173

## Сборка

    npm run build
    npm run preview

## Линтер

    npm run lint

## Структура

    src/
    ├── data/
    │   └── mockBooks.ts      # 12 демонстрационных книг
    ├── types/
    │   └── book.ts           # тип Book, BookStatus, BookCategory
    ├── App.tsx               # стартовый экран и вычисления
    ├── App.css               # стили приложения
    └── main.tsx              # точка входа React
    docs/
    └── project-spec.md       # спецификация проекта

## Ограничения первой версии

В ЛР №1 входит: типизированная модель, mock-данные, стартовый экран с расчётами.

Не входит (появится в следующих ЛР): React Router, CRUD, формы, localStorage,
Redux Toolkit, импорт JSON, mock API, состояния loading/error/empty/no-results.