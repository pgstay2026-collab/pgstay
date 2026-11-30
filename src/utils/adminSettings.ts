import { useState, useEffect, useCallback } from 'react'

export interface AdminSettings {
  adminName: string
  roleTitle: string
  contactEmail: string
  compactView: boolean
  highContrastBadges: boolean
  autoOpenPreviews: boolean
  alertOnNewReports: boolean
  campusRadiusThresholdKm: number
  themeAccent: 'forest' | 'deep-pine' | 'sand'
}

const SETTINGS_KEY = 'yahin_admin_settings_v1'

const DEFAULT_SETTINGS: AdminSettings = {
  adminName: 'Campus Safety Liaison (K. Srinivas)',
  roleTitle: 'University Accommodation Desk',
  contactEmail: 'accommodations-desk@mru.edu.in',
  compactView: false,
  highContrastBadges: false,
  autoOpenPreviews: true,
  alertOnNewReports: true,
  campusRadiusThresholdKm: 2.5,
  themeAccent: 'forest',
}

export function getStoredAdminSettings(): AdminSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    if (!raw) {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(DEFAULT_SETTINGS))
      return DEFAULT_SETTINGS
    }
    const parsed = JSON.parse(raw)
    return { ...DEFAULT_SETTINGS, ...parsed }
  } catch {
    return DEFAULT_SETTINGS
  }
}

export function saveStoredAdminSettings(settings: AdminSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
    window.dispatchEvent(new CustomEvent('yahin_admin_settings_updated', { detail: settings }))
  } catch {
    // noop
  }
}

export function useAdminSettings(): [AdminSettings, (updates: Partial<AdminSettings>) => void, () => void] {
  const [settings, setSettings] = useState<AdminSettings>(() => getStoredAdminSettings())

  useEffect(() => {
    const handleUpdate = () => {
      setSettings(getStoredAdminSettings())
    }
    window.addEventListener('yahin_admin_settings_updated', handleUpdate)
    window.addEventListener('storage', handleUpdate)
    return () => {
      window.removeEventListener('yahin_admin_settings_updated', handleUpdate)
      window.removeEventListener('storage', handleUpdate)
    }
  }, [])

  const updateSettings = useCallback((updates: Partial<AdminSettings>) => {
    const next = { ...getStoredAdminSettings(), ...updates }
    saveStoredAdminSettings(next)
    setSettings(next)
  }, [])

  const resetSettings = useCallback(() => {
    saveStoredAdminSettings(DEFAULT_SETTINGS)
    setSettings(DEFAULT_SETTINGS)
  }, [])

  return [settings, updateSettings, resetSettings]
}

