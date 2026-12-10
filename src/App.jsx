import { useState } from "react"
import {books, genres} from './data/books.js'
import BookGrid from './components/BookGrid.jsx'
import FilterBar from './components/FilterBar.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import LoanPanel from './components/LoanPanel.jsx'
import ReservationForm from "./components/ReservationForm.jsx"

function App() {
  const [activeGenre, setActiveGenre] = useState('Todos')
  const [loans, setLoans] = useState([])

  const visibleBooks = activeGenre === 'Todos'
  ? books
  : books.filter((book) => book.genre === activeGenre)

  function handleBorrow(book){
    if(!book.available) return

    setLoans((currentLoans) => {
      const alreadyLoaned = currentLoans.some((loan) => loan.id === book.id)
      if(alreadyLoaned) return currentLoans

      return [...currentLoans, book]
    })
  }

  function handleReturn(bookId) {
    setLoans((currentLoans) =>
      currentLoans.filter((book) => book.id !== bookId),
    )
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
          onGenreChange={setActiveGenre}
        />
        <ReservationForm books={books} />
        <LoanPanel loans={loans} onReturn={handleReturn} />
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