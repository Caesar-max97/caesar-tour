import { Navigate, useLocation } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

export default function ProtectedRoute({ children, requireAdmin = false }) {
  const { user, isAdmin, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <p className="text-sm text-gray-600 dark:text-gray-300" role="status">
        Loading your account...
      </p>
    )
  }

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    )
  }

  if (requireAdmin && !isAdmin) {
    return (
      <p className="text-gray-700 dark:text-gray-200">
        You do not have access to this page
      </p>
    )
  }

  return children
}
