import useOnlineStatus from '../hooks/useOnlineStatus'

export default function OfflineBanner() {
  const isOnline = useOnlineStatus()

  if (isOnline) return null

  return (
    <div
      role="status"
      className="bg-forest-100 px-4 py-2 text-center text-sm text-forest-900 dark:bg-forest-900 dark:text-forest-100"
    >
      You are offline. Showing saved information where available. Maps and Zara
      AI need an internet connection.
    </div>
  )
}
