import { useState } from 'react'
import { books, genres } from './data/books.js'
import ActivityPanel from './components/ActivityPanel.jsx'
import BookGrid from './components/BookGrid.jsx'
import FilterBar from './components/FilterBar.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import LoanPanel from './components/LoanPanel.jsx'
import ReservationForm from './components/ReservationForm.jsx'
import { emitActivity } from './lib/eventBus.js'

function App() {
  const [activeGenre, setActiveGenre] = useState('Todos')
  const [loans, setLoans] = useState([])

  const visibleBooks =
    activeGenre === 'Todos'
      ? books
      : books.filter((book) => book.genre === activeGenre)

  function handleGenreChange(genre) {
    setActiveGenre(genre)
    emitActivity(`Filtro aplicado: ${genre}`)
  }

  function handleBorrow(book) {
    if (!book.available || loans.some((loan) => loan.id === book.id)) {
      return
    }

    setLoans((currentLoans) => {
      if (currentLoans.some((loan) => loan.id === book.id)) {
        return currentLoans
      }

      return [...currentLoans, book]
    })
    emitActivity(`Livro emprestado: ${book.title}`)
  }

  function handleReturn(bookId) {
    const returnedBook = loans.find((book) => book.id === bookId)
    if (!returnedBook) return

    setLoans((currentLoans) =>
      currentLoans.filter((book) => book.id !== bookId),
    )
    emitActivity(`Livro devolvido: ${returnedBook.title}`)
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <Header bookCount={books.length} loanCount={loans.length} />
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
          onGenreChange={handleGenreChange}
        />
        <ReservationForm books={books} />
        <LoanPanel loans={loans} onReturn={handleReturn} />
        <ActivityPanel />
        <BookGrid
          books={visibleBooks}
          loans={loans}
          onBorrow={handleBorrow}
        />
      </main>
      <Footer />
    </div>
  )
}

export default App