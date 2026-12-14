import ProductList from '../components/ProductList'
import type { FavoritesControls, Product } from '../types'

interface FavoritesPageProps extends FavoritesControls {
  products: readonly Product[]
}

export default function FavoritesPage({ products, ...favoriteControls }: FavoritesPageProps) {
  return (
    <>
      <h1>Избранное</h1>
      <ProductList
        products={products}
        emptyMessage="В избранном пока ничего нет"
        {...favoriteControls}
      />
    </>
  )
}
