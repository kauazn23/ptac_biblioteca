import BookCard from './BookCard.jsx'

function BookGrid({books, loans, onBorrow}) {
    if(books.length === 0) {
        return (
            <p className='rounded-lg border border-dashed border-slate-300 p-8 text-center text-slate-600
            dark:border-slate-700 dark:text-slate-400'>
                Nenhum livro encontrado para esse genero
            </p>
        )
    }
    return (
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3'>
            {books.map((book) =>(
                <BookCard
                key={book.id}
                book={book}
                isLoaned={loans.some((loan) => loan.id === book.id)}
                onBorrow={onBorrow}
                />
            ))}

        </div>
    )
}

export default BookGrid