import { STAYS, type Stay } from '../data/stays'
import { getAuthSession } from './authSession'
import { buildGoogleMapsDirectionsUrl, type Coords } from './geoLocation'

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined) || ''

export interface ApiResult<T> {
  data: T
  source: 'api' | 'local'
}

/**
 * Backend-ready async data client.
 * Uses VITE_API_BASE_URL when configured; otherwise falls back cleanly to local seed data.
 */
export async function fetchStays(params?: {
  lat?: number
  lng?: number
  limit?: number
}): Promise<ApiResult<Stay[]>> {
  if (API_BASE) {
    try {
      const qs = new URLSearchParams()
      if (params?.lat !== undefined) qs.set('lat', String(params.lat))
      if (params?.lng !== undefined) qs.set('lng', String(params.lng))
      if (params?.limit !== undefined) qs.set('limit', String(params.limit))
      const res = await fetch(`${API_BASE}/api/stays?${qs.toString()}`)
      if (res.ok) {
        const json = (await res.json()) as { stays?: Stay[] }
        if (Array.isArray(json.stays)) {
          return { data: json.stays, source: 'api' }
        }
      }
    } catch {
      // Fall back to local stays
    }
  }
  return { data: STAYS, source: 'local' }
}

export async function fetchStayById(id: string): Promise<Stay | null> {
  const { data } = await fetchStays()
  return data.find((s) => s.id === id) ?? null
}

export async function submitPropertyEnquiry(payload: {
  stayId: string
  phone: string
}): Promise<{ ok: boolean; enquiryId?: string; error?: string }> {
  const session = getAuthSession()
  if (!session) {
    return { ok: false, error: 'AUTH_REQUIRED' }
  }

  if (API_BASE) {
    try {
      const res = await fetch(`${API_BASE}/api/enquiries`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.token}`,
        },
        body: JSON.stringify(payload),
      })
      if (res.ok) {
        const data = (await res.json()) as { enquiryId?: string }
        return { ok: true, enquiryId: data.enquiryId }
      }
    } catch {
      // Fall back to local confirmation in preview
    }
  }

  return { ok: true, enquiryId: `enq_${Date.now().toString(36)}` }
}

export async function getAuthenticatedDirectionsUrl(params: {
  stayId: string
  origin: Coords
  destination: Coords
}): Promise<{ ok: boolean; url?: string; error?: string }> {
  const session = getAuthSession()
  if (!session) {
    return { ok: false, error: 'AUTH_REQUIRED' }
  }

  return {
    ok: true,
    url: buildGoogleMapsDirectionsUrl(params.origin, params.destination, 'walking'),
  }
}
