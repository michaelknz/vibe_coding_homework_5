import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navigation from './components/Navigation'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import NotFoundPage from './pages/NotFoundPage'
import ProductPage from './pages/ProductPage'
import type { Product, ProductsResponse, ProductsState } from './types'

const PRODUCTS_URL = 'https://dummyjson.com/products?limit=30'

export default function App() {
  const [request, setRequest] = useState<ProductsState>({ status: 'loading' })
  const [favoriteIds, setFavoriteIds] = useState<ReadonlySet<number>>(() => new Set())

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

  function toggleFavorite(id: number) {
    setFavoriteIds(current => {
      const next = new Set(current)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const favorites: Product[] = request.status === 'success'
    ? request.products.filter(product => favoriteIds.has(product.id))
    : []
  const favoriteControls = { favoriteIds, onToggleFavorite: toggleFavorite }

  return (
    <>
      <Navigation favoriteCount={favoriteIds.size} />
      <main className="mx-auto max-w-5xl px-4 py-6">
        <Routes>
          <Route path="/" element={<CatalogPage request={request} {...favoriteControls} />} />
          <Route path="/favorites" element={<FavoritesPage products={favorites} {...favoriteControls} />} />
          <Route path="/products/:id" element={<ProductPage request={request} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  )
}
