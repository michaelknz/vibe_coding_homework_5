import { useState } from 'react'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import SearchForm from '../components/SearchForm'
import type { FavoritesControls, ProductsState } from '../types'

interface CatalogPageProps extends FavoritesControls {
  request: ProductsState
}

export default function CatalogPage({ request, ...favoriteControls }: CatalogPageProps) {
  const [query, setQuery] = useState('')
  const results = request.status === 'success'
    ? request.products.filter(product => product.title.toLowerCase().includes(query))
    : []

  return (
    <>
      <h1>Каталог товаров</h1>
      <SearchForm onSearch={setQuery} />
      {request.status === 'success'
        ? <ProductList products={results} {...favoriteControls} />
        : <RequestState status={request.status} />}
    </>
  )
}
