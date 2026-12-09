import BookCard from './BookCard.jsx'

function BookGrid({books}) {
    if(books.lenght === 0) {
        return (
            <p className='rounded-lg border border-dashed border-slate-300 p-8 text-center text-slate-600
            dark:border-slate-700 dark:text-slate-400'>
            </p>
        )
    }
    return (
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3'>
            {books.map((book) =>(
                <BookCard key={book.id} book={book} />
            ))}

        </div>
    )
}

export default BookGrid