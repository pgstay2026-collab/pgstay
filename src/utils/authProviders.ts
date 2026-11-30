import { setAuthSession, type AuthSession } from './authSession'
import { saveStoredProfile, getStoredProfile } from './userProfile'

export type OAuthProvider = 'google' | 'facebook'

export interface SocialLoginResult {
  provider: OAuthProvider
  session: AuthSession
}

/**
 * Implementation-ready Google OAuth handler.
 * Production swap:
 *   - Supabase: `await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo } })`
 *   - Firebase: `await signInWithPopup(auth, new GoogleAuthProvider())`
 */
export async function signInWithGoogle(): Promise<SocialLoginResult> {
  // Simulated OAuth handshake delay for preview mode
  await new Promise((r) => setTimeout(r, 450))

  const existing = getStoredProfile()
  const email = existing.email || 'prashanth.poloju@gmail.com'
  const name = existing.name || 'Prashanth Poloju'

  const session = setAuthSession({ email, name })
  return { provider: 'google', session }
}

/**
 * Implementation-ready Facebook OAuth handler.
 * Production swap:
 *   - Supabase: `await supabase.auth.signInWithOAuth({ provider: 'facebook', options: { redirectTo } })`
 *   - Firebase: `await signInWithPopup(auth, new FacebookAuthProvider())`
 */
export async function signInWithFacebook(): Promise<SocialLoginResult> {
  await new Promise((r) => setTimeout(r, 450))

  const existing = getStoredProfile()
  const email = existing.email || 'prashanth.poloju@gmail.com'
  const name = existing.name || 'Prashanth Poloju'

  const session = setAuthSession({ email, name })
  return { provider: 'facebook', session }
}

/**
 * Implementation-ready 4-digit Email OTP sender for new user registration.
 * Production swap: `await fetch('/api/auth/send-otp', { method: 'POST', body: JSON.stringify({ email }) })`
 */
export async function sendRegistrationOtp(email: string): Promise<{ sentTo: string }> {
  await new Promise((r) => setTimeout(r, 350))
  return { sentTo: email }
}

/**
 * Implementation-ready 4-digit Email OTP verifier.
 * Production swap: `await fetch('/api/auth/verify-otp', { method: 'POST', body: JSON.stringify({ email, otp }) })`
 */
export async function verifyRegistrationOtp(
  payload: {
    name: string
    phone: string
    age: string
    email: string
    otp: string
  }
): Promise<AuthSession> {
  await new Promise((r) => setTimeout(r, 450))

  if (!/^\d{4}$/.test(payload.otp)) {
    throw new Error('Please enter the 4-digit verification code.')
  }

  const existing = getStoredProfile()
  saveStoredProfile({
    ...existing,
    name: payload.name,
    phone: payload.phone,
    email: payload.email,
  })

  return setAuthSession({
    name: payload.name,
    email: payload.email,
  })
}
