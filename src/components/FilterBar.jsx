function FilterBar({ genres, activeGenre, onGenreChange}) {
    return (
        <nav aria-label="Filtrar livros por gênero" className = "mb-6">
            <ul className="flex flex-wrap gap-2"> {genres.map((genre) => { const isActive = activeGenre === genre
                return (
                    <li key={genre}>
                        <button type="button" aria-pressed={isActive} onClick={() => onGenreChange (genre)}  className={`rounded-full border px-4 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
                  isActive
                    ? 'border-emerald-700 bg-emerald-700 text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-emerald-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {genre}
                </button>
                    </li>
                )
            })}</ul>
        </nav>
    )
}

export default FilterBar