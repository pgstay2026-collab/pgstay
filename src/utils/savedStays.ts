import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'yahin_saved_stays'
const EVENT_NAME = 'yahin_saved_stays_changed'

export function getSavedStays(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function toggleSavedStay(id: string): string[] {
  try {
    const current = getSavedStays()
    const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: next }))
    return next
  } catch {
    return []
  }
}

export function isStaySaved(id: string): boolean {
  return getSavedStays().includes(id)
}

export function useSavedStays(): [string[], (id: string) => void] {
  const [saved, setSaved] = useState<string[]>(() => getSavedStays())

  useEffect(() => {
    const handleUpdate = () => {
      setSaved(getSavedStays())
    }
    window.addEventListener(EVENT_NAME, handleUpdate)
    window.addEventListener('storage', handleUpdate)
    return () => {
      window.removeEventListener(EVENT_NAME, handleUpdate)
      window.removeEventListener('storage', handleUpdate)
    }
  }, [])

  const toggle = useCallback((id: string) => {
    const updated = toggleSavedStay(id)
    setSaved(updated)
  }, [])

  return [saved, toggle]
}
