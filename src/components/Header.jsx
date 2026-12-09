function Header({ bookCount, loanCount }) {
    return (
        <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 sm:flex-row sm:items-end sm:justify-between sm:px-6">
                <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">Estante aberta
                </p>
                <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl"> Biblioteca Digital
                </h1>
                <p className="mt-1 hidden text-sm text-slate-600 dark:text-slate-400 sm:inline"> Um bom livro sempre acha um novo leitor
                </p>
            </div>
            <div className="flex gap-5 text-sm text-slate-600 dark:text-slate-300">
                <p>{bookCount} livros no acervo</p>
                <p>Empréstimos ({loanCount})</p>
            </div>
            </div>
            <div className="flex flex-wrap gap-5 gap-y-1 text-sm text-slate-600 dark:text-slate-300">
                <p>{bookCount} livros no acervo</p>
                <p>Emprestimos ({loanCount})</p>
            </div>
        </header>
    )
}

export default Header