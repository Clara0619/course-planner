import { useOnlineStatus } from '../hooks/useOnlineStatus'

export function NetworkStatusBanner() {
  const online = useOnlineStatus()

  if (online) {
    return null
  }

  return (
    <div className="bg-yellow-100 text-yellow-800 text-sm px-4 py-2 text-center">
      You are currently offline. Some features may be unavailable. Changes will sync when back online.
    </div>
  )
}


