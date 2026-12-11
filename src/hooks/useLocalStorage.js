import { useEffect, useState } from 'react'

function read(key, initial) {
  try {
    const raw = localStorage.getItem(key)
    return raw === null ? initial : JSON.parse(raw)
  } catch {
    return initial
  }
}

// useState that survives a reload. Storage can be blocked, so every access is guarded.
export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => read(key, initial))
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* storage unavailable: keep working in memory */
    }
  }, [key, value])
  return [value, setValue]
}
