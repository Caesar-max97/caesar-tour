import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import DashboardService from '../services/DashboardService'

const service = new DashboardService()

export default function Dashboard() {
  const [summary, setSummary] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let active = true

    service
      .getSummary()
      .then((result) => {
        if (active) setSummary(result)
      })
      .catch(() => {
        if (active) setError(true)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  return (
    <div className="space-y-8">
      <section className="rounded-3xl bg-forest-900 px-6 py-8 text-white sm:px-8 sm:py-10">
        <p className="text-sm font-semibold uppercase tracking-wide text-gold-400">
          Caesar Tour
        </p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
          Welcome to Cross River
        </h1>
        <p className="mt-3 max-w-2xl text-forest-100">
          Discover memorable places and experiences across the state.
        </p>
        <Link
          to="/attractions"
          className="mt-6 inline-flex items-center rounded-xl bg-gold-400 px-5 py-3 font-semibold text-forest-900 transition hover:bg-gold-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
        >
          Explore all attractions
        </Link>
      </section>

      {loading && (
        <p className="text-sm text-gray-600 dark:text-gray-300">
          Loading dashboard...
        </p>
      )}
      {error && (
        <p role="alert" className="text-sm text-red-600">
          We could not load the dashboard. Please try again.
        </p>
      )}

      {summary && !error && (
        <>
          <section aria-label="Attraction statistics" className="grid gap-4 sm:grid-cols-3">
            {[
              ['Attractions', summary.totalAttractions],
              ['LGAs covered', summary.lgasCovered],
              ['Categories', summary.categoriesCovered],
            ].map(([label, value]) => (
              <article
                key={label}
                className="rounded-2xl border border-forest-100 bg-white p-5 dark:border-white/10 dark:bg-white/5"
              >
                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
                  {label}
                </p>
                <p className="mt-2 text-3xl font-bold text-forest-700 dark:text-gold-400">
                  {value}
                </p>
              </article>
            ))}
          </section>

          {summary.featured.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-forest-900 dark:text-forest-100">
                Featured attractions
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {summary.featured.map((attraction) => (
                  <Link
                    key={attraction.id}
                    to={`/attractions/${attraction.slug}`}
                    className="group overflow-hidden rounded-2xl border border-forest-100 bg-white dark:border-white/10 dark:bg-white/5"
                  >
                    <img
                      src={attraction.coverImage}
                      alt={attraction.name}
                      loading="lazy"
                      className="h-36 w-full object-cover transition group-hover:scale-[1.02]"
                    />
                    <h3 className="p-4 font-semibold text-forest-900 dark:text-forest-100">
                      {attraction.name}
                    </h3>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  )
}
