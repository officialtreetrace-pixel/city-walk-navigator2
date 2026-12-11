import { useCallback, useEffect, useState } from 'react'

// Fetches JSON from `url`. Aborts on unmount or when the url changes,
// so a slow old response can never overwrite a newer one.
// `loading` is derived: a result only counts if it belongs to the current request.
export function useFetch(url) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState({ key: null, data: null, error: null })
  const key = url ? `${url}#${attempt}` : null

  useEffect(() => {
    if (!key) return undefined
    const controller = new AbortController()
    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`The server answered with status ${res.status}.`)
        return res.json()
      })
      .then((data) => setResult({ key, data, error: null }))
      .catch((err) => {
        if (err.name === 'AbortError') return
        setResult({ key, data: null, error: err.message || 'Network error.' })
      })
    return () => controller.abort()
  }, [url, key])

  const retry = useCallback(() => setAttempt((n) => n + 1), [])
  const current = result.key === key
  return { data: current ? result.data : null, error: current ? result.error : null, loading: Boolean(key) && !current, retry }
}
