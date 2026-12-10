import { useState } from "react"
import { emitActivity } from '../lib/eventBus.js'

function checkAvailability(isAvailable){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(isAvailable)
        }, 800)
    })
}

function BookCard({book, isLoaned, onBorrow}) {
    const { title, author, genre, pages, available } = book
    const canBorrow = available && !isLoaned
    const [isChecking, setIsChecking] = useState(false)
    const [availabilityMessage, setAvailabilityMessage] = useState('')

    let availabilityLabel = 'Disponível'
  if (isLoaned) {
    availabilityLabel = 'Emprestado'
  } else if (!available) {
    availabilityLabel = 'Indisponível'
  }

  async function handleAvailabilityCheck(){
    setIsChecking(true)
    setAvailabilityMessage('')

    const isAvailableNow = await checkAvailability(canBorrow)
    const result = isAvailableNow
    ? 'Disponivel para emprestimo'
    : 'indisponivel no momento'

    setAvailabilityMessage(result)
    setIsChecking(false)
    emitActivity(`Consulta concluída: ${title} — ${result}`)
  }

    return (
        <article className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition
        hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-5 flex h-28 items-end rounded-lg bg-emerald-50 p-4 transition group-hover:bg-emerald-100 dark:bg-emerald-950 dark:group-hover:bg-emerald-900">
                <span className="text-4xl font-bold text-emerald-800 dark:text-emerald-200">
                    {title.charAt(0)}
                </span>
            </div>

            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                {genre}
            </p>
            <h2 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
                {title}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{author}</p>
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                {pages} paginas
            </p>
            <p
        className={`mt-4 text-sm font-medium ${
          canBorrow
            ? 'text-emerald-700 dark:text-emerald-400'
            : 'text-rose-700 dark:text-rose-400'
        }`}
      >
        {availabilityLabel}
            </p>
            <button
            type="button"
            disabled={!canBorrow}
            onClick={() => onBorrow(book)}
            className="mt-4 w-full rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600 dark:disabled:bg-slate-700 dark:disabled:text-slate-400"
      >
            {isLoaned ? 'Emprestado' : 'Emprestar'}
            </button>

            <button type="button"
            disabled={isChecking}
            onClick={handleAvailabilityCheck}
            className="mt-2 w-full rounded-lg border border-emerald-700 px-4 oy-2 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:cursor-wait disabled:opacity-70 dark:text-emerald-300 dark:hover:bg-slate-800">
                {isChecking ? 'consultando...' : 'consultar disponibilidade'}
            </button>

            {availabilityMessage && (
                <p role="status"
                className="mt-3 text-sm text-slate-700 dark:text-slate-300">
                    {availabilityMessage}
                </p>
            )}
        </article>
    )
}

export default BookCard