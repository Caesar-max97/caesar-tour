import { useState } from 'react'
import { Link } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

export default function ForgotPassword() {
  const { requestPasswordReset } = useAuth()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSuccess('')
    setSubmitting(true)

    try {
      setSuccess(await requestPasswordReset(email))
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="mx-auto max-w-md rounded-3xl border border-forest-100 bg-white p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-white/5">
      <p className="text-sm font-semibold text-forest-500">Caesar Tour</p>
      <h1 className="mt-2 text-2xl font-bold text-forest-900 dark:text-gold-400">
        Reset your password
      </h1>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
        Enter your account email and we will send a reset link if it is
        registered.
      </p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor="reset-email"
            className="mb-1.5 block text-sm font-medium text-forest-900 dark:text-forest-100"
          >
            Email
          </label>
          <input
            id="reset-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              setError('')
              setSuccess('')
            }}
            className="w-full rounded-xl border border-forest-100 bg-white px-3 py-2.5 text-forest-900 outline-none focus:border-forest-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
          />
        </div>

        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}
        {success && (
          <p role="status" className="text-sm text-forest-700 dark:text-forest-100">
            {success}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-gold-500 px-4 py-3 font-semibold text-forest-900 transition hover:bg-gold-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'Sending...' : 'Send reset link'}
        </button>
      </form>

      <Link
        to="/login"
        className="mt-5 inline-block text-sm font-semibold text-forest-700 hover:text-forest-900 dark:text-gold-400"
      >
        Back to sign in
      </Link>
    </section>
  )
}
