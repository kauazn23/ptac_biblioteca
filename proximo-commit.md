# Catálogo da Biblioteca Digital

O código abaixo está separado por caminho. A primeira parte corrige o catálogo que você copiou; a segunda é o próximo incremento da interface. Copie os arquivos na ordem indicada.

## Revisão de `src/data/livros.js`

O catálogo tem uma boa base: 12 livros e os campos de disponibilidade. Antes de usar o filtro, corrija estes pontos:

- O enunciado espera `src/data/books.js`, com `export const books` e `export const genres`.
- Use nomes de propriedades em inglês: `title`, `author`, `genre`, `pages` e `available`.
- Padronize a grafia dos gêneros. Por exemplo, `ficcção`, `historia`, `Fantasia` e `Mistério` não podem aparecer como variações diferentes.
- `pages` deve ser número, não texto entre aspas.
- Há cinco gêneros na lista mais “Todos”, mas nenhum livro está classificado como “Ciência”. Acrescentei um livro desse gênero para que cinco gêneros estejam representados no catálogo.
- Corrigi também “O extrangeiro” para “O estrangeiro” e normalizei alguns títulos.

### Sugestão de mensagem para o commit dos dados

```text
feat: add initial book catalog
```

### `src/data/books.js`

```js
export const genres = [
  'Todos',
  'Ficção',
  'Fantasia',
  'Mistério',
  'História',
  'Ciência',
]

export const books = [
  {
    id: 1,
    title: 'Orgulho e preconceito',
    author: 'Jane Austen',
    genre: 'História',
    pages: 279,
    available: true,
  },
  {
    id: 2,
    title: '1984',
    author: 'George Orwell',
    genre: 'Ficção',
    pages: 328,
    available: false,
  },
  {
    id: 3,
    title: 'Crime e castigo',
    author: 'Fiódor Dostoiévski',
    genre: 'Mistério',
    pages: 671,
    available: true,
  },
  {
    id: 4,
    title: 'Hamlet',
    author: 'William Shakespeare',
    genre: 'História',
    pages: 342,
    available: true,
  },
  {
    id: 5,
    title: 'Cem anos de solidão',
    author: 'Gabriel García Márquez',
    genre: 'Ficção',
    pages: 417,
    available: false,
  },
  {
    id: 6,
    title: 'Anna Kariênina',
    author: 'Liev Tolstói',
    genre: 'História',
    pages: 864,
    available: true,
  },
  {
    id: 7,
    title: 'Odisseia',
    author: 'Homero',
    genre: 'Fantasia',
    pages: 541,
    available: false,
  },
  {
    id: 8,
    title: 'O estrangeiro',
    author: 'Albert Camus',
    genre: 'Ficção',
    pages: 123,
    available: false,
  },
  {
    id: 9,
    title: 'Os irmãos Karamázov',
    author: 'Fiódor Dostoiévski',
    genre: 'Mistério',
    pages: 824,
    available: true,
  },
  {
    id: 10,
    title: 'O velho e o mar',
    author: 'Ernest Hemingway',
    genre: 'Ficção',
    pages: 127,
    available: false,
  },
  {
    id: 11,
    title: 'Grandes esperanças',
    author: 'Charles Dickens',
    genre: 'História',
    pages: 505,
    available: true,
  },
  {
    id: 12,
    title: 'Dom Quixote',
    author: 'Miguel de Cervantes',
    genre: 'Fantasia',
    pages: 940,
    available: true,
  },
  {
    id: 13,
    title: 'Uma breve história do tempo',
    author: 'Stephen Hawking',
    genre: 'Ciência',
    pages: 256,
    available: true,
  },
]
```

## Próximo incremento — catálogo e filtro

Este conjunto monta a página do catálogo, separa a interface em componentes e filtra os livros pelo gênero selecionado. Ele usa `books` e `genres` do módulo acima.

### Sugestão de mensagem para o próximo commit

```text
feat: build responsive catalog and genre filter
```

### `src/components/Header.jsx`

```jsx
function Header({ bookCount }) {
  return (
    <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 sm:flex-row sm:items-end sm:justify-between sm:px-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
            Estante aberta
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            Biblioteca Digital
          </h1>
          <p className="mt-1 hidden text-sm text-slate-600 dark:text-slate-400 sm:inline">
            Um bom livro sempre encontra um novo leitor.
          </p>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {bookCount} livros no acervo
        </p>
      </div>
    </header>
  )
}

export default Header
```

### `src/components/FilterBar.jsx`

```jsx
function FilterBar({ genres, activeGenre, onGenreChange }) {
  return (
    <nav aria-label="Filtrar livros por gênero" className="mb-6">
      <ul className="flex flex-wrap gap-2">
        {genres.map((genre) => {
          const isActive = activeGenre === genre

          return (
            <li key={genre}>
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => onGenreChange(genre)}
                className={`rounded-full border px-4 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
                  isActive
                    ? 'border-emerald-700 bg-emerald-700 text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-emerald-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {genre}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export default FilterBar
```

### `src/components/BookCard.jsx`

```jsx
function BookCard({ book }) {
  const { title, author, genre, pages, available } = book

  return (
    <article className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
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
        {pages} páginas
      </p>
      <p
        className={`mt-4 text-sm font-medium ${
          available
            ? 'text-emerald-700 dark:text-emerald-400'
            : 'text-rose-700 dark:text-rose-400'
        }`}
      >
        {available ? 'Disponível' : 'Indisponível'}
      </p>
    </article>
  )
}

export default BookCard
```

### `src/components/BookGrid.jsx`

```jsx
import BookCard from './BookCard.jsx'

function BookGrid({ books }) {
  if (books.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-slate-300 p-8 text-center text-slate-600 dark:border-slate-700 dark:text-slate-400">
        Nenhum livro encontrado para este gênero.
      </p>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  )
}

export default BookGrid
```

### `src/components/Footer.jsx`

```jsx
function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-200 dark:border-slate-800">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-sm text-slate-600 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>Biblioteca Digital</p>
        <p> </p>
      </div>
    </footer>
  )
}

export default Footer
```

### `src/App.jsx`

```jsx
import { useState } from 'react'
import { books, genres } from './data/books.js'
import BookGrid from './components/BookGrid.jsx'
import FilterBar from './components/FilterBar.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'

function App() {
  const [activeGenre, setActiveGenre] = useState('Todos')
  const visibleBooks =
    activeGenre === 'Todos'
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
```

## Ordem para aplicar

1. Corrija o catálogo e salve como `src/data/books.js`.
2. Crie os componentes listados em `src/components/`.
3. Substitua o conteúdo de `src/App.jsx`.
4. Rode `npm run build` antes de fazer os commits.

O primeiro incremento do documento não inclui empréstimos, reservas, consulta assíncrona ou painel de atividade. A próxima etapa abaixo adiciona empréstimos e devoluções.

## Próximo commit — empréstimos e devoluções

Antes de copiar este código, ajuste `src/data/books.js`:

- Troque o gênero `'todos'` por `'Todos'` em `genres`. “Todos” é uma opção do filtro, não um gênero de livro.
- Use a mesma capitalização e acentuação em `genres` e em cada propriedade `genre`. Por exemplo, `'ficcção'` deve ser `'Ficção'` e `'história'` deve corresponder exatamente ao item da lista.
- Altere os valores de `pages` que ainda estão entre aspas, como `'328'`, para números (`328`).
- No catálogo atual, nenhum livro usa o gênero `'ciência'`. Para representar cinco gêneros, acrescente um livro dessa categoria ou escolha um gênero diferente para a lista.

O `BookGrid.jsx` atual também tem o erro `books.lenght`. O código abaixo corrige para `books.length` e inclui uma mensagem quando o filtro não encontra livros.

### Mensagem sugerida para este commit

```text
feat: add book loans and returns
```

### `src/components/BookCard.jsx`

Substitua o conteúdo atual deste arquivo:

```jsx
function BookCard({ book, isLoaned, onBorrow }) {
  const { title, author, genre, pages, available } = book
  const canBorrow = available && !isLoaned

  let availabilityLabel = 'Disponível'
  if (isLoaned) {
    availabilityLabel = 'Emprestado'
  } else if (!available) {
    availabilityLabel = 'Indisponível'
  }

  return (
    <article className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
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
        {pages} páginas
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
    </article>
  )
}

export default BookCard
```

### `src/components/BookGrid.jsx`

Substitua o conteúdo atual:

```jsx
import BookCard from './BookCard.jsx'

function BookGrid({ books, loans, onBorrow }) {
  if (books.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-slate-300 p-8 text-center text-slate-600 dark:border-slate-700 dark:text-slate-400">
        Nenhum livro encontrado para este gênero.
      </p>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
      {books.map((book) => (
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
```

### `src/components/LoanPanel.jsx`

Crie este arquivo:

```jsx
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
                {book.title} <span className="text-slate-500">— {book.author}</span>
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
```

### `src/components/Header.jsx`

Atualize a propriedade do cabeçalho para receber o total de empréstimos:

```jsx
function Header({ bookCount, loanCount }) {
  return (
    <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 sm:flex-row sm:items-end sm:justify-between sm:px-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
            Estante aberta
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            Biblioteca Digital
          </h1>
          <p className="mt-1 hidden text-sm text-slate-600 dark:text-slate-400 sm:inline">
            Um bom livro sempre encontra um novo leitor.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-600 dark:text-slate-300">
          <p>{bookCount} livros no acervo</p>
          <p>Empréstimos ({loanCount})</p>
        </div>
      </div>
    </header>
  )
}

export default Header
```

### `src/App.jsx`

Substitua o conteúdo atual. O total do cabeçalho vem de `loans.length`; não crie outro estado para contar empréstimos.

```jsx
import { useState } from 'react'
import { books, genres } from './data/books.js'
import BookGrid from './components/BookGrid.jsx'
import FilterBar from './components/FilterBar.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import LoanPanel from './components/LoanPanel.jsx'

function App() {
  const [activeGenre, setActiveGenre] = useState('Todos')
  const [loans, setLoans] = useState([])

  const visibleBooks =
    activeGenre === 'Todos'
      ? books
      : books.filter((book) => book.genre === activeGenre)

  function handleBorrow(book) {
    if (!book.available) return

    setLoans((currentLoans) => {
      const alreadyLoaned = currentLoans.some((loan) => loan.id === book.id)
      if (alreadyLoaned) return currentLoans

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
        <LoanPanel loans={loans} onReturn={handleReturn} />
        <BookGrid books={visibleBooks} loans={loans} onBorrow={handleBorrow} />
      </main>
      <Footer />
    </div>
  )
}

export default App
```

Depois de copiar os arquivos, rode `npm run build`. O empréstimo é mantido somente no estado React; persistência e os demais recursos ficam para etapas posteriores.
