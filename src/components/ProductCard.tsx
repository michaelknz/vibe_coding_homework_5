import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export default function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col rounded border border-gray-200 p-4">
      <h2 className="font-semibold break-words">
        <Link to={`/products/${product.id}`} className="hover:text-blue-700 hover:underline">
          {product.title}
        </Link>
      </h2>
      <p className="mt-1 mb-3 text-sm break-words text-gray-600">{product.category}</p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
        <p className="font-medium"><span className="sr-only">Цена </span>{product.price}</p>
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          className="py-1 text-sm text-blue-700 hover:underline"
        >
          {isFavorite ? 'Убрать из избранного' : 'В избранное'}
          <span className="sr-only"> · {product.title}</span>
        </button>
      </div>
    </article>
  )
}
