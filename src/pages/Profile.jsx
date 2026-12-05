import { useEffect, useState } from 'react'
import useAuth from '../hooks/useAuth'

export default function Profile() {
  const { user, profile, profileError, updateProfile, signOut } = useAuth()
  const [fullName, setFullName] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [saving, setSaving] = useState(false)
  const [signingOut, setSigningOut] = useState(false)

  useEffect(() => {
    setFullName(profile?.fullName ?? '')
  }, [profile])

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSuccess('')
    setSaving(true)

    try {
      await updateProfile({ fullName: fullName.trim() })
      setSuccess('Profile updated.')
    } catch {
      setError('We could not update your profile. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  async function handleSignOut() {
    setError('')
    setSigningOut(true)
    try {
      await signOut()
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSigningOut(false)
    }
  }

  return (
    <section className="mx-auto max-w-2xl rounded-3xl border border-forest-100 bg-white p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-white/5">
      <h1 className="text-2xl font-bold text-forest-900 dark:text-gold-400">
        Your profile
      </h1>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
        Update your account name. Email and role are read-only.
      </p>

      {profileError && (
        <p role="alert" className="mt-5 text-sm text-red-600">
          {profileError}
        </p>
      )}

      {profile && (
        <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="profile-full-name"
              className="mb-1.5 block text-sm font-medium text-forest-900 dark:text-forest-100"
            >
              Full name
            </label>
            <input
              id="profile-full-name"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              value={fullName}
              onChange={(event) => {
                setFullName(event.target.value)
                setError('')
                setSuccess('')
              }}
              className="w-full rounded-xl border border-forest-100 bg-white px-3 py-2.5 text-forest-900 outline-none focus:border-forest-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
            />
          </div>

          <div>
            <span className="mb-1.5 block text-sm font-medium text-forest-900 dark:text-forest-100">
              Email
            </span>
            <p className="rounded-xl bg-cream px-3 py-2.5 text-gray-700 dark:bg-white/5 dark:text-gray-200">
              {user?.email}
            </p>
          </div>

          <div>
            <span className="mb-1.5 block text-sm font-medium text-forest-900 dark:text-forest-100">
              Role
            </span>
            <p className="rounded-xl bg-cream px-3 py-2.5 capitalize text-gray-700 dark:bg-white/5 dark:text-gray-200">
              {profile.role}
            </p>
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
            disabled={saving}
            className="w-full rounded-xl bg-gold-500 px-4 py-3 font-semibold text-forest-900 transition hover:bg-gold-400 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {saving ? 'Saving...' : 'Save changes'}
          </button>
        </form>
      )}

      <button
        type="button"
        onClick={handleSignOut}
        disabled={signingOut}
        className="mt-6 rounded-xl border border-forest-500 px-4 py-2.5 font-semibold text-forest-700 hover:bg-forest-50 disabled:cursor-not-allowed disabled:opacity-60 dark:text-forest-100 dark:hover:bg-white/10"
      >
        {signingOut ? 'Signing out...' : 'Sign out'}
      </button>
      {!profile && user && !profileError && (
        <p role="status" className="mt-5 text-sm text-gray-600 dark:text-gray-300">
          Profile information is unavailable.
        </p>
      )}
    </section>
  )
}
