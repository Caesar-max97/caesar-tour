import { useState } from 'react'
import { Link } from 'react-router-dom'
import PasswordInput from '../components/PasswordInput'
import useAuth from '../hooks/useAuth'

export default function ResetPassword() {
  const { updatePassword, validatePassword } = useAuth()
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSuccess('')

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
      await updatePassword(password)
      setSuccess('Your password has been updated.')
      setPassword('')
      setConfirmPassword('')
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
        Choose a new password
      </h1>
      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <PasswordInput
          id="new-password"
          label="New password"
          value={password}
          autoComplete="new-password"
          onChange={(event) => {
            setPassword(event.target.value)
            setError('')
            setSuccess('')
          }}
        />
        <PasswordInput
          id="confirm-new-password"
          label="Confirm new password"
          value={confirmPassword}
          autoComplete="new-password"
          onChange={(event) => {
            setConfirmPassword(event.target.value)
            setError('')
            setSuccess('')
          }}
        />

        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}
        {success && (
          <p role="status" className="text-sm text-forest-700 dark:text-forest-100">
            {success}{' '}
            <Link
              to="/profile"
              className="font-semibold text-forest-900 underline dark:text-gold-400"
            >
              Go to profile
            </Link>
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-gold-500 px-4 py-3 font-semibold text-forest-900 transition hover:bg-gold-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'Updating...' : 'Update password'}
        </button>
      </form>
    </section>
  )
}
