import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import AttractionService from '../services/AttractionService'
import ImageGallery from '../components/ImageGallery'

const service = new AttractionService()

export default function AttractionDetail() {
  const { slug } = useParams()
  const [attraction, setAttraction] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let active = true
    setAttraction(null)
    setLoading(true)
    setError(false)

    service
      .getBySlug(slug)
      .then((result) => {
        if (active) setAttraction(result)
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
  }, [slug])

  return (
    <div>
      <Link
        to="/attractions"
        className="inline-flex rounded-lg text-sm font-semibold text-forest-700 hover:text-forest-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 dark:text-gold-400"
      >
        &larr; Back to attractions
      </Link>

      {loading && (
        <p className="mt-6 text-gray-600 dark:text-gray-300">
          Loading attraction...
        </p>
      )}
      {error && (
        <p role="alert" className="mt-6 text-red-600">
          We could not load this attraction. Please try again.
        </p>
      )}
      {!loading && !error && !attraction && (
        <p className="mt-6 text-gray-600 dark:text-gray-300">
          Attraction not found.
        </p>
      )}

      {attraction && !error && (
        <article className="mt-6">
          <ImageGallery images={attraction.images} />
          <div className="mt-6">
            <h1 className="text-3xl font-bold text-forest-900 dark:text-gold-400">
              {attraction.name}
            </h1>
            <p className="mt-2 text-gray-600 dark:text-gray-300">
              {attraction.lga}
              {attraction.lga && attraction.category ? ' · ' : ''}
              {attraction.category}
            </p>
            {attraction.description && (
              <p className="mt-5 max-w-3xl leading-relaxed text-gray-700 dark:text-gray-200">
                {attraction.description}
              </p>
            )}

            <dl className="mt-6 grid gap-4 rounded-2xl border border-forest-100 bg-white p-5 sm:grid-cols-2 dark:border-white/10 dark:bg-white/5">
              <div>
                <dt className="text-sm font-medium text-gray-600 dark:text-gray-300">
                  Entry fee
                </dt>
                <dd className="mt-1 font-semibold">
                  {attraction.entryFee ?? 'Not yet verified'}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-600 dark:text-gray-300">
                  Opening hours
                </dt>
                <dd className="mt-1 font-semibold">
                  {attraction.openingHours ?? 'Not yet verified'}
                </dd>
              </div>
            </dl>
          </div>
        </article>
      )}
    </div>
  )
}
