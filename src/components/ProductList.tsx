import ProductCard from './ProductCard'
import type { Product } from '../types'

interface ProductListProps {
  products: readonly Product[]
  emptyMessage?: string
}

export default function ProductList({
  products,
  emptyMessage = 'Ничего не найдено',
}: ProductListProps) {
  if (products.length === 0) {
    return <p role="status" className="rounded-2xl border border-stone-300 bg-white p-5">{emptyMessage}</p>
  }

  return (
    <ul role="list" aria-label="Список товаров" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {products.map(product => (
        <li key={product.id} className="min-w-0">
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  )
}
