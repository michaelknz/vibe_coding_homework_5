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
    <form onSubmit={handleSubmit} role="search" className="mb-7 max-w-2xl">
      <label htmlFor="product-search" className="mb-2 block text-sm font-medium">
        Название товара
      </label>
      <div className="flex flex-wrap gap-2 sm:flex-nowrap">
        <input
          id="product-search"
          type="search"
          value={value}
          onChange={event => setValue(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'search-error' : undefined}
          placeholder="Например, mascara"
          className="min-w-0 basis-full rounded-full border border-stone-300 bg-white px-4 py-2.5 sm:flex-1"
        />
        <button type="submit" className="rounded-full bg-[#233e31] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#345543]">
          Найти
        </button>
        <button type="button" onClick={resetSearch} className="rounded-full border border-stone-300 px-5 py-2.5 text-sm font-semibold hover:bg-stone-200">
          Сбросить
        </button>
      </div>
      {error && <p id="search-error" role="alert" className="mt-2 text-sm text-red-800">{error}</p>}
    </form>
  )
}
