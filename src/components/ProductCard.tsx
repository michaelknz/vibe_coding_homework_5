import type { Product } from '../types'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex h-full min-w-0 flex-col items-start rounded-2xl border border-stone-300 bg-white p-5">
      <p className="mb-3 max-w-full rounded-full bg-[#e6ede1] px-3 py-1 text-xs font-medium break-words text-[#233e31]">
        {product.category}
      </p>
      <h2 className="mb-4 text-xl leading-tight font-semibold break-words">{product.title}</h2>
      <p className="mt-auto text-2xl font-semibold tabular-nums">
        <span className="sr-only">Цена </span>{product.price}
      </p>
    </article>
  )
}
