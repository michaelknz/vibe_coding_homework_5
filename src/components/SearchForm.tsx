import { useState } from 'react'
import type { FormEvent } from 'react'

interface SearchFormProps {
  onSearch: (query: string) => void
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = value.trim()

    if (!query) {
      setError('Введите название товара')
      return
    }
    if ([...query].length < 2) {
      setError('Введите минимум 2 символа')
      return
    }

    setError('')
    onSearch(query.toLowerCase())
  }

  function resetSearch() {
    setValue('')
    setError('')
    onSearch('')
  }

  return (
    <form onSubmit={handleSubmit} role="search" className="mb-6 max-w-xl">
      <label htmlFor="product-search" className="sr-only">
        Название товара
      </label>
      <div className="flex flex-wrap gap-2">
        <input
          id="product-search"
          type="search"
          value={value}
          onChange={event => setValue(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'search-error' : undefined}
          placeholder="Название товара"
          className="min-w-0 flex-1 rounded border border-gray-300 px-3 py-2 text-sm placeholder:text-gray-500"
        />
        <button type="submit" className="rounded bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800">
          Найти
        </button>
        <button type="button" onClick={resetSearch} className="px-1 text-sm text-gray-600 hover:underline">
          Сбросить
        </button>
      </div>
      {error && <p id="search-error" role="alert" className="mt-2 text-sm text-red-800">{error}</p>}
    </form>
  )
}
