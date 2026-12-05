import { useEffect, useState } from 'react'
import ConnectivityService from '../services/ConnectivityService'

const connectivityService = new ConnectivityService()

export default function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(() =>
    connectivityService.isOnline()
  )

  useEffect(
    () => connectivityService.subscribe(setIsOnline),
    []
  )

  return isOnline
}
