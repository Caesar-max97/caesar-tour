export default class ConnectivityService {
  isOnline() {
    return navigator.onLine
  }

  subscribe(callback) {
    const updateStatus = () => callback(this.isOnline())

    window.addEventListener('online', updateStatus)
    window.addEventListener('offline', updateStatus)

    return () => {
      window.removeEventListener('online', updateStatus)
      window.removeEventListener('offline', updateStatus)
    }
  }
}
