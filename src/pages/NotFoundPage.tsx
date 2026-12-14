import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <>
      <h1>Маршрут не найден</h1>
      <Link to="/" className="text-blue-700 hover:underline">← В каталог</Link>
    </>
  )
}
