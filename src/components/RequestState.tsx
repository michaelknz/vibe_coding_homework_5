import type { ProductsState } from '../types'

interface RequestStateProps {
  status: Exclude<ProductsState['status'], 'success'>
}

export default function RequestState({ status }: RequestStateProps) {
  if (status === 'error') {
    return <p role="alert" className="text-red-700">Не удалось загрузить товары</p>
  }

  return <p role="status">Загрузка товаров…</p>
}
