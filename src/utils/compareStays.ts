import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'yahin_compared_stays'
const EVENT_NAME = 'yahin_compared_stays_changed'
export const MAX_COMPARE = 3

export function getComparedStays(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function setComparedStays(ids: string[]): string[] {
  try {
    const valid = ids.slice(0, MAX_COMPARE)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(valid))
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: valid }))
    return valid
  } catch {
    return []
  }
}

export function toggleComparedStay(id: string): string[] {
  try {
    const current = getComparedStays()
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : current.length < MAX_COMPARE
      ? [...current, id]
      : current
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: next }))
    return next
  } catch {
    return []
  }
}

export function clearComparedStays(): void {
  try {
    localStorage.removeItem(STORAGE_KEY)
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: [] }))
  } catch {
    // noop
  }
}

export function useComparedStays(): [string[], (id: string) => void, (ids: string[]) => void, () => void] {
  const [compared, setCompared] = useState<string[]>(() => getComparedStays())

  useEffect(() => {
    const handleUpdate = () => {
      setCompared(getComparedStays())
    }
    window.addEventListener(EVENT_NAME, handleUpdate)
    window.addEventListener('storage', handleUpdate)
    return () => {
      window.removeEventListener(EVENT_NAME, handleUpdate)
      window.removeEventListener('storage', handleUpdate)
    }
  }, [])

  const toggle = useCallback((id: string) => {
    const updated = toggleComparedStay(id)
    setCompared(updated)
  }, [])

  const setAll = useCallback((ids: string[]) => {
    const updated = setComparedStays(ids)
    setCompared(updated)
  }, [])

  const clear = useCallback(() => {
    clearComparedStays()
    setCompared([])
  }, [])

  return [compared, toggle, setAll, clear]
}
