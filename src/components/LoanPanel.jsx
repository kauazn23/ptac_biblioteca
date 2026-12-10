function LoanPanel({ loans, onReturn }) {
  return (
    <section
      aria-labelledby="loans-heading"
      className="mb-8 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900"
    >
      <h2
        id="loans-heading"
        className="text-lg font-semibold text-slate-900 dark:text-white"
      >
        Empréstimos ativos
      </h2>

      {loans.length === 0 ? (
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Você ainda não emprestou nenhum livro.
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {loans.map((book) => (
            <li
              key={book.id}
              className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
            >
              <span className="text-sm text-slate-700 dark:text-slate-200">
                {book.title}{' '}
                <span className="text-slate-500">— {book.author}</span>
              </span>
              <button
                type="button"
                onClick={() => onReturn(book.id)}
                className="self-start rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 sm:self-auto"
              >
                Devolver
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default LoanPanel