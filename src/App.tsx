import { useEffect, useState } from 'react'
import SearchForm from './components/SearchForm'
import ProductList from './components/ProductList'
import RequestState from './components/RequestState'
import type { Product, ProductsResponse, ProductsState } from './types'

const PRODUCTS_URL = 'https://dummyjson.com/products?limit=30'
const EMPTY_PRODUCTS: Product[] = []

export default function App() {
  const [request, setRequest] = useState<ProductsState>({ status: 'loading' })
  const [query, setQuery] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadProducts() {
      try {
        const response = await fetch(PRODUCTS_URL, { signal: controller.signal })
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }

        const { products }: ProductsResponse = await response.json()
        if (!controller.signal.aborted) {
          setRequest({ status: 'success', products })
        }
      } catch {
        if (!controller.signal.aborted) {
          setRequest({ status: 'error' })
        }
      }
    }

    void loadProducts()
    return () => controller.abort()
  }, [])

  const products = request.status === 'success' ? request.products : EMPTY_PRODUCTS
  const results = products.filter(product => product.title.toLowerCase().includes(query))

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
      <h1 className="mb-6 text-4xl font-semibold tracking-tight sm:text-5xl">Каталог товаров</h1>
      <SearchForm onSearch={setQuery} />
      {request.status === 'success'
        ? <ProductList products={results} />
        : <RequestState status={request.status} />}
    </main>
  )
}
