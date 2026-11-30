import { useState, useEffect, useCallback } from 'react'

export interface UserProfile {
  name: string
  email: string
  phone: string
  university: string
  location?: string
  studentId: string
  avatarType: 'initials' | 'art'
  avatarColor: string
}

export interface StayPreferences {
  accommodationType: 'Hostel' | 'PG' | 'Any'
  budgetRange: '3k-8k' | 'under-8k' | '8k-12k' | '12k-plus' | 'flexible'
  roomArrangement: 'Single' | '2-Sharing' | '3-Sharing' | 'Any'
  foodPreference: 'Veg / Non-Veg' | 'Vegetarian' | 'Eggetarian / Non-Veg' | 'Self-cook / No Mess' | 'Any'
}

const DEFAULT_PROFILE: UserProfile = {
  name: 'Prashanth Poloju',
  email: 'prashanth.poloju@gmail.com',
  phone: '+91 98104 22391',
  university: 'Malla Reddy University (MRU)',
  location: 'Hyderabad, Telangana',
  studentId: 'MRU-2026-ENG-0842',
  avatarType: 'initials',
  avatarColor: '#223D2F',
}

const DEFAULT_PREFERENCES: StayPreferences = {
  accommodationType: 'Any',
  budgetRange: '3k-8k',
  roomArrangement: 'Any',
  foodPreference: 'Veg / Non-Veg',
}

const PROFILE_KEY = 'yahin_user_profile_v2'
const PREFERENCES_KEY = 'yahin_stay_preferences_v2'
const PROFILE_EVENT = 'yahin_user_profile_updated'
const PREFERENCES_EVENT = 'yahin_stay_preferences_updated'

export function getStoredProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(PROFILE_KEY)
    if (!raw) return DEFAULT_PROFILE
    const parsed = JSON.parse(raw)
    return { ...DEFAULT_PROFILE, ...parsed }
  } catch {
    return DEFAULT_PROFILE
  }
}

export function saveStoredProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile))
    window.dispatchEvent(new CustomEvent(PROFILE_EVENT, { detail: profile }))
  } catch {
    // noop
  }
}

export function getStoredPreferences(): StayPreferences {
  try {
    const raw = localStorage.getItem(PREFERENCES_KEY)
    if (!raw) return DEFAULT_PREFERENCES
    const parsed = JSON.parse(raw)
    return { ...DEFAULT_PREFERENCES, ...parsed }
  } catch {
    return DEFAULT_PREFERENCES
  }
}

export function saveStoredPreferences(prefs: StayPreferences): void {
  try {
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify(prefs))
    window.dispatchEvent(new CustomEvent(PREFERENCES_EVENT, { detail: prefs }))
  } catch {
    // noop
  }
}

export function useUserProfile(): [UserProfile, (updated: Partial<UserProfile>) => void, () => void] {
  const [profile, setProfile] = useState<UserProfile>(() => getStoredProfile())

  useEffect(() => {
    const handleUpdate = () => {
      setProfile(getStoredProfile())
    }
    window.addEventListener(PROFILE_EVENT, handleUpdate)
    window.addEventListener('storage', handleUpdate)
    return () => {
      window.removeEventListener(PROFILE_EVENT, handleUpdate)
      window.removeEventListener('storage', handleUpdate)
    }
  }, [])

  const updateProfile = useCallback((updated: Partial<UserProfile>) => {
    const next = { ...getStoredProfile(), ...updated }
    saveStoredProfile(next)
    setProfile(next)
  }, [])

  const resetProfile = useCallback(() => {
    saveStoredProfile(DEFAULT_PROFILE)
    setProfile(DEFAULT_PROFILE)
  }, [])

  return [profile, updateProfile, resetProfile]
}

export function useStayPreferences(): [StayPreferences, (updated: Partial<StayPreferences>) => void] {
  const [prefs, setPrefs] = useState<StayPreferences>(() => getStoredPreferences())

  useEffect(() => {
    const handleUpdate = () => {
      setPrefs(getStoredPreferences())
    }
    window.addEventListener(PREFERENCES_EVENT, handleUpdate)
    window.addEventListener('storage', handleUpdate)
    return () => {
      window.removeEventListener(PREFERENCES_EVENT, handleUpdate)
      window.removeEventListener('storage', handleUpdate)
    }
  }, [])

  const updatePreferences = useCallback((updated: Partial<StayPreferences>) => {
    const next = { ...getStoredPreferences(), ...updated }
    saveStoredPreferences(next)
    setPrefs(next)
  }, [])

  return [prefs, updatePreferences]
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/)
  if (parts.length === 0) return 'Y'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}
