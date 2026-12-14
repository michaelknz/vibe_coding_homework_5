import { Link, useParams } from 'react-router-dom'
import RequestState from '../components/RequestState'
import type { ProductsState } from '../types'

interface ProductPageProps {
  request: ProductsState
}

export default function ProductPage({ request }: ProductPageProps) {
  const { id } = useParams()
  const backLink = (
    <Link to="/" className="text-blue-700 hover:underline">
      ← В каталог
    </Link>
  )

  if (request.status !== 'success') {
    return (
      <>
        <h1>Товар</h1>
        <RequestState status={request.status} />
      </>
    )
  }

  const product = request.products.find(item => String(item.id) === id)
  if (!product) {
    return (
      <>
        <h1>Товар не найден</h1>
        {backLink}
      </>
    )
  }

  return (
    <>
      <h1 className="break-words">{product.title}</h1>
      <dl className="mb-6 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
        <dt className="text-gray-600">Категория</dt>
        <dd className="break-words">{product.category}</dd>
        <dt className="text-gray-600">Цена</dt>
        <dd>{product.price}</dd>
      </dl>
      {backLink}
    </>
  )
}
