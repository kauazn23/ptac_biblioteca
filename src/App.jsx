import { useState } from "react"
import {books, genres} from './data/books.js'
import BookGrid from './components/BookGrid.jsx'
import FilterBar from './components/FilterBar.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'

function App() {
  const [activeGenre, setActiveGenre] = useState('Todos')
  const visibleBooks = activeGenre === 'Todos'
  ? books
  : books.filter((book) => book.genre === activeGenre)

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <Header bookCount={books.length} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            Catálogo
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Escolha um gênero para explorar a coleção.
          </p>
        </div>
        <FilterBar
          genres={genres}
          activeGenre={activeGenre}
          onGenreChange={setActiveGenre}
        />
        <BookGrid books={visibleBooks} />
      </main>
      <Footer />
    </div>
  )
}

export default App
