import { useLocation } from 'react-router-dom'

export default function Placeholder() {
  const { pathname } = useLocation()
  const name = pathname === '/' ? 'dashboard' : pathname.slice(1)

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-8 dark:border-white/10 dark:bg-white/5">
      <h1 className="text-2xl font-bold capitalize text-forest-700 dark:text-gold-400">
        {name}
      </h1>
      <p className="mt-2 text-gray-600 dark:text-gray-300">
        This page is coming soon.
      </p>
    </div>
  )
}