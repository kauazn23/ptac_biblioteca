import {useState} from 'react'
import { emitActivity } from '../lib/eventBus'

function ReservationForm({books}) {
    const [bookID, setBookId] =useState('')
    const [email, setemail] =useState('')
    const [error, setError] = useState('')
    const [confirmation, setConfirmation]=useState('')

    function handleSubmit(event){
        event.preventDefault()

        const trimmedEmail = email.trim()
        const atIndex = trimmedEmail.indexOf('@')
        const dotIndex = trimmedEmail.indexOf('.', atIndex + 1)
        const isEmailValid =
            atIndex > 0 &&
            dotIndex > atIndex + 1 &&
            dotIndex < trimmedEmail.length - 1

        if(!bookID){
            setError('Selecione um livro para continuar.')
            setConfirmation('')
            return
        }
        if(!isEmailValid){
            setError('Digite seu e-mail para continuar.')
            setConfirmation('')
            return
        }
        const selectedBook = books.find((book)=> String(book.id) === bookID)
        if(!selectedBook){
            setError('selecione um livro valido')
            setConfirmation('')
            return
        }

        setError('')
        setemail('')
        setBookId('')
        setConfirmation(`Reserva registrada para "${selectedBook.title}".`)

        emitActivity(`Reserva registrada: ${selectedBook.title}`)
    }
    function clearFeedback(){
        setError('')
        setConfirmation('')
    }
    return (
        <section aria-labelledby='reservation-heading'
        className='mb-8 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900'>
            <h2 id='reservation-heading'
            className='text-lg font-semibold text-slate-900 dark:text-white'>
                Reservar livro
            </h2>
            <p className='mt-1 text-sm text-slate-600 dark:text-slate400'>
                Informe o email e o livro para confirmar sua solicitação
            </p>
            <form onSubmit={handleSubmit} noValidate className='mt-4 grid gap-4 sm:grid-cols-2'>
                <div>
                    <label htmlFor="reservation-book"
                    className='mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200'>
                        Livro
                    </label>
                    <select id="reservation-book"
                    value={bookID}
                    onChange={(event) => {
                        setBookId(event.target.value)
                        clearFeedback()
                    }}
                    className='w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100'
                    >
                        <option value="">Selecionar um livro</option>
                         {books.map((book) => (
                            <option key={book.id} value={book.id}>
                            {book.title}
                            </option>
                            ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="reservation-email"
                    className='mb-1 block text-sm font-medium text-slate-700  dark:text-slate-200'>
                        E-mail
                    </label>
                    <input id='reservation-email' type="text"
                    inputMode='email'
                    autoComplete='email'
                    value={email}
                    onChange={(event) => {
                        setemail(event.target.value)
                        clearFeedback()
                    }}
                    placeholder='seu@email.com'
                    className='w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100'
                    />
                </div>

                <div className='sm:col-span-2'>
                    <button type='submit'
                    className='rounded-lg bg-emerald-700 px-5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700'>
                        Enviar reserva
                    </button>
                </div>
            </form>

            {error && (
                <p role='alert' className='mt-3 text-sm text-rose-700 dark:text-rose-400'>
                    {error}
                </p>
            )}
            {confirmation && (
                <p role='status' className='mt-3 text-sm text-emerald-700 dark:text-emerald-400'>
                    {confirmation}
                </p>
            )}
        </section>
    )
}
export default ReservationForm