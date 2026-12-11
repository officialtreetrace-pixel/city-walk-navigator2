import { useEffect, useState } from 'react'

// Progress from 0 to 1 over `durationMs` for each new `runId`. Cleans up its timer.
// A value only counts for the run that produced it, so a new run starts at 0.
export function useProgress(runId, durationMs) {
  const [state, setState] = useState({ runId: null, value: 0 })
  useEffect(() => {
    if (!runId) return undefined
    const start = Date.now()
    const id = setInterval(() => {
      const value = Math.min((Date.now() - start) / durationMs, 1)
      setState({ runId, value })
      if (value >= 1) clearInterval(id)
    }, 250)
    return () => clearInterval(id)
  }, [runId, durationMs])
  return runId && state.runId === runId ? state.value : 0
}
