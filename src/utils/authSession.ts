import { useCallback, useEffect, useState } from 'react'

export interface AuthSession {
  email: string
  name: string
  token: string
  loggedInAt: number
}

const AUTH_KEY = 'pgstay_auth_session_v1'
const AUTH_EVENT = 'pgstay_auth_session_updated'

export function getAuthSession(): AuthSession | null {
  try {
    const raw = localStorage.getItem(AUTH_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as AuthSession
    return parsed && parsed.token ? parsed : null
  } catch {
    return null
  }
}

export function setAuthSession(session: Omit<AuthSession, 'token' | 'loggedInAt'>): AuthSession {
  const full: AuthSession = {
    ...session,
    token: `pgs_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`,
    loggedInAt: Date.now(),
  }
  try {
    localStorage.setItem(AUTH_KEY, JSON.stringify(full))
    window.dispatchEvent(new CustomEvent(AUTH_EVENT, { detail: full }))
  } catch {
    // noop
  }
  return full
}

export function clearAuthSession(): void {
  try {
    localStorage.removeItem(AUTH_KEY)
    localStorage.removeItem('yahin_user_profile_v2')
    localStorage.removeItem('yahin_stay_preferences_v2')
    window.dispatchEvent(new CustomEvent(AUTH_EVENT, { detail: null }))
    window.dispatchEvent(new CustomEvent('yahin_user_profile_updated'))
  } catch {
    // noop
  }
}

export function useAuthSession(): {
  session: AuthSession | null
  isAuthenticated: boolean
  login: (data: Omit<AuthSession, 'token' | 'loggedInAt'>) => AuthSession
  logout: () => void
} {
  const [session, setSession] = useState<AuthSession | null>(() => getAuthSession())

  useEffect(() => {
    const sync = () => setSession(getAuthSession())
    window.addEventListener(AUTH_EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(AUTH_EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const login = useCallback((data: Omit<AuthSession, 'token' | 'loggedInAt'>) => {
    const created = setAuthSession(data)
    setSession(created)
    return created
  }, [])

  const logout = useCallback(() => {
    clearAuthSession()
    setSession(null)
  }, [])

  return {
    session,
    isAuthenticated: Boolean(session),
    login,
    logout,
  }
}
