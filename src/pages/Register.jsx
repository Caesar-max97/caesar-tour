import { useState } from 'react'
import { Link } from 'react-router-dom'
import PasswordInput from '../components/PasswordInput'
import useAuth from '../hooks/useAuth'

export default function Register() {
  const { signUp, validatePassword } = useAuth()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!validatePassword(password)) {
      setError('Password must be at least 8 characters')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setSubmitting(true)
    try {
      await signUp(email, password, fullName.trim())
      setSuccess(true)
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
        Create your account
      </h1>
      {success ? (
        <p role="status" className="mt-5 rounded-xl bg-forest-50 p-4 text-forest-900 dark:bg-white/10 dark:text-forest-100">
          Check your email to confirm your account
        </p>
      ) : (
        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="register-name"
              className="mb-1.5 block text-sm font-medium text-forest-900 dark:text-forest-100"
            >
              Full name
            </label>
            <input
              id="register-name"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              value={fullName}
              onChange={(event) => {
                setFullName(event.target.value)
                setError('')
              }}
              className="w-full rounded-xl border border-forest-100 bg-white px-3 py-2.5 text-forest-900 outline-none focus:border-forest-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
            />
          </div>

          <div>
            <label
              htmlFor="register-email"
              className="mb-1.5 block text-sm font-medium text-forest-900 dark:text-forest-100"
            >
              Email
            </label>
            <input
              id="register-email"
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
            id="register-password"
            label="Password"
            value={password}
            autoComplete="new-password"
            onChange={(event) => {
              setPassword(event.target.value)
              setError('')
            }}
          />
          <PasswordInput
            id="register-confirm-password"
            label="Confirm password"
            value={confirmPassword}
            autoComplete="new-password"
            onChange={(event) => {
              setConfirmPassword(event.target.value)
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
            {submitting ? 'Creating account...' : 'Create account'}
          </button>
        </form>
      )}

      <p className="mt-5 text-sm text-gray-600 dark:text-gray-300">
        Already have an account?{' '}
        <Link
          to="/login"
          className="font-semibold text-forest-700 hover:text-forest-900 dark:text-gold-400"
        >
          Sign in
        </Link>
      </p>
    </section>
  )
}
