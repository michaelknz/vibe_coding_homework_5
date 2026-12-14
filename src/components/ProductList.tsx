import ProductCard from './ProductCard'
import type { FavoritesControls, Product } from '../types'

interface ProductListProps extends FavoritesControls {
  products: readonly Product[]
  emptyMessage?: string
}

export default function ProductList({
  products,
  emptyMessage = 'Ничего не найдено',
  favoriteIds,
  onToggleFavorite,
}: ProductListProps) {
  if (products.length === 0) {
    return <p role="status">{emptyMessage}</p>
  }

  return (
    <ul role="list" aria-label="Список товаров" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {products.map(product => (
        <li key={product.id} className="min-w-0">
          <ProductCard
            product={product}
            isFavorite={favoriteIds.has(product.id)}
            onToggleFavorite={onToggleFavorite}
          />
        </li>
      ))}
    </ul>
  )
}
