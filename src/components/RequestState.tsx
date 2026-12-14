import type { ProductsState } from '../types'

interface RequestStateProps {
  status: Exclude<ProductsState['status'], 'success'>
}

export default function RequestState({ status }: RequestStateProps) {
  if (status === 'error') {
    return (
      <p role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-5 text-red-900">
        Не удалось загрузить товары
      </p>
    )
  }

  return (
    <p role="status" className="rounded-2xl border border-stone-300 bg-white p-5">
      Загрузка товаров…
    </p>
  )
}
