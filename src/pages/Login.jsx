import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import PasswordInput from '../components/PasswordInput'
import useAuth from '../hooks/useAuth'

export default function Login() {
  const { signIn } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      await signIn(email, password)
      navigate(location.state?.from ?? '/', { replace: true })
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
        Sign in
      </h1>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
        Sign in to manage your account.
      </p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor="login-email"
            className="mb-1.5 block text-sm font-medium text-forest-900 dark:text-forest-100"
          >
            Email
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              setError('')
            }}
            className="w-full rounded-xl border border-forest-100 bg-white px-3 py-2.5 text-forest-900 outline-none focus:border-forest-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
          />
        </div>

        <PasswordInput
          id="login-password"
          label="Password"
          value={password}
          autoComplete="current-password"
          onChange={(event) => {
            setPassword(event.target.value)
            setError('')
          }}
        />

        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-gold-500 px-4 py-3 font-semibold text-forest-900 transition hover:bg-gold-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'Signing in...' : 'Sign in'}
        </button>
      </form>

      <div className="mt-5 flex flex-wrap justify-between gap-3 text-sm">
        <Link
          to="/forgot-password"
          className="font-medium text-forest-700 hover:text-forest-900 dark:text-gold-400"
        >
          Forgot password?
        </Link>
        <Link
          to="/register"
          className="font-medium text-forest-700 hover:text-forest-900 dark:text-gold-400"
        >
          Create an account
        </Link>
      </div>
    </section>
  )
}
