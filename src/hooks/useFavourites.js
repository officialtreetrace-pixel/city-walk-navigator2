import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { useAuth } from './useAuth'

export function useFavourites() {
  const { user } = useAuth()
  const [ids, setIds] = useLocalStorage(`cw_favs_${user.email}`, [])
  const toggle = useCallback(
    (id) => setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])),
    [setIds],
  )
  return { ids, toggle }
}
