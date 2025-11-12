export function registerSimpleSW(path = '/sw.js') {
  if (!('serviceWorker' in navigator)) return
  if (import.meta.env.DEV) return
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register(path)
      .catch(() => {
        // ignore registration errors
      })
  })
}


