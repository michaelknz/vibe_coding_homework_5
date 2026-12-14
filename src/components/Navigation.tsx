import { NavLink } from 'react-router-dom'

interface NavigationProps {
  favoriteCount: number
}

const linkClass = 'border-b-2 border-transparent py-3 hover:text-blue-700 aria-[current=page]:border-blue-700 aria-[current=page]:text-blue-700'

export default function Navigation({ favoriteCount }: NavigationProps) {
  return (
    <header className="border-b border-gray-200">
      <nav aria-label="Основная навигация" className="mx-auto flex max-w-5xl flex-wrap gap-x-6 px-4 text-sm font-medium">
        <NavLink to="/" end className={linkClass}>Каталог</NavLink>
        <NavLink to="/favorites" className={linkClass}>
          Избранное <span aria-live="polite">({favoriteCount})</span>
        </NavLink>
      </nav>
    </header>
  )
}
