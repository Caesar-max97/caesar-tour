import { useEffect, useMemo, useState } from 'react'
import { MapPin, Search, Tag, Mountain } from 'lucide-react'
import { Link } from 'react-router-dom'
import AttractionService from '../services/AttractionService'

const service = new AttractionService()

export default function Attractions() {
  const [attractions, setAttractions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [lga, setLga] = useState('')
  const [category, setCategory] = useState('')

  useEffect(() => {
    service
      .getAll()
      .then(setAttractions)
      .catch(() => setError('We could not load attractions. Please try again.'))
      .finally(() => setLoading(false))
  }, [])

  const lgas = useMemo(
    () => service.uniqueValues(attractions, 'lga'),
    [attractions]
  )
  const categories = useMemo(
    () => service.uniqueValues(attractions, 'category'),
    [attractions]
  )
  const results = useMemo(
    () => service.filter(attractions, { search, lga, category }),
    [attractions, search, lga, category]
  )

  const field =
    'rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-forest-500 dark:border-white/10 dark:bg-white/5'

  return (
    <div>
      <h1 className="text-2xl font-bold text-forest-700 dark:text-gold-400">
        Explore Attractions
      </h1>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
        Discover places to visit across Cross River State.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or LGA"
            className={`${field} w-full pl-9`}
          />
        </div>
        <select
          value={lga}
          onChange={(e) => setLga(e.target.value)}
          className={field}
        >
          <option value="">All LGAs</option>
          {lgas.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={field}
        >
          <option value="">All categories</option>
          {categories.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>

      {loading && <p className="mt-8 text-gray-500">Loading attractions...</p>}
      {error && <p className="mt-8 text-red-600">{error}</p>}

      {!loading && !error && results.length === 0 && (
        <p className="mt-8 text-gray-500">No attractions match your search.</p>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((a) => (
          <Link
            key={a.id}
            to={`/attractions/${a.slug}`}
            className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-white/10 dark:bg-white/5"
          >
            <div className="flex h-36 items-center justify-center bg-forest-100 text-forest-500 dark:bg-white/10">
              {a.coverImage ? (
                <img
                  src={a.coverImage}
                  alt={a.name}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              ) : (
                <Mountain size={36} />
              )}
            </div>
            <div className="p-4">
              <h2 className="font-semibold">{a.name}</h2>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-300">
                <MapPin size={14} /> {a.lga}
              </p>
              {a.category && (
                <p className="mt-1 flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-300">
                  <Tag size={14} /> {a.category}
                </p>
              )}
              {!a.hasVerifiedDetails && (
                <p className="mt-3 text-xs text-gray-500">
                  Fees and opening hours not yet verified.
                </p>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}