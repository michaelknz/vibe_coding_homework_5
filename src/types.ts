export interface Product {
  id: number
  title: string
  category: string
  price: number
}

export interface ProductsResponse {
  products: Product[]
}

export type ProductsState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; products: Product[] }

export interface FavoritesControls {
  favoriteIds: ReadonlySet<number>
  onToggleFavorite: (id: number) => void
}
