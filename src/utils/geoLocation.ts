import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Stay } from '../data/stays'

export interface Coords {
  lat: number
  lng: number
}

export type GeoStatus = 'idle' | 'requesting' | 'granted' | 'denied'

export interface GeoState {
  coords: Coords
  isLive: boolean
  status: GeoStatus
  updatedAt: number
}

export const MRU_DEFAULT_COORDS: Coords = { lat: 17.5565, lng: 78.4485 }

const GEO_CACHE_KEY = 'pgstay_geo_cache_v1'
const GEO_EVENT = 'pgstay_geo_updated'
const CACHE_TTL_MS = 10 * 60 * 1000 // 10 minutes

let inflightRequest: Promise<GeoState> | null = null

export function haversineKm(a: Coords, b: Coords): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180
  const R = 6371
  const dLat = toRad(b.lat - a.lat)
  const dLng = toRad(b.lng - a.lng)
  const sinLat = Math.sin(dLat / 2)
  const sinLng = Math.sin(dLng / 2)
  const h =
    sinLat * sinLat +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinLng * sinLng
  const km = 2 * R * Math.asin(Math.sqrt(h))
  return Math.round(km * 10) / 10
}

export function getCachedGeo(): GeoState {
  try {
    const raw = localStorage.getItem(GEO_CACHE_KEY)
    if (!raw) {
      return {
        coords: MRU_DEFAULT_COORDS,
        isLive: false,
        status: 'idle',
        updatedAt: 0,
      }
    }
    const parsed = JSON.parse(raw) as GeoState
    if (parsed?.coords?.lat && parsed?.coords?.lng) {
      return parsed
    }
  } catch {
    // noop
  }
  return {
    coords: MRU_DEFAULT_COORDS,
    isLive: false,
    status: 'idle',
    updatedAt: 0,
  }
}

function saveGeoState(state: GeoState): void {
  try {
    localStorage.setItem(GEO_CACHE_KEY, JSON.stringify(state))
  } catch {
    // noop
  }
  window.dispatchEvent(new CustomEvent(GEO_EVENT, { detail: state }))
}

/**
 * Non-blocking, deduplicated geolocation fetcher.
 * Uses browser cached position first (maximumAge: 5m, enableHighAccuracy: false)
 * so the UI never stalls or feels slow.
 */
export function requestUserLocation(forceRefresh = false): Promise<GeoState> {
  const cached = getCachedGeo()
  if (
    !forceRefresh &&
    cached.isLive &&
    Date.now() - cached.updatedAt < CACHE_TTL_MS
  ) {
    return Promise.resolve(cached)
  }

  if (inflightRequest && !forceRefresh) {
    return inflightRequest
  }

  if (!('geolocation' in navigator)) {
    const fallback: GeoState = {
      coords: MRU_DEFAULT_COORDS,
      isLive: false,
      status: 'denied',
      updatedAt: Date.now(),
    }
    saveGeoState(fallback)
    return Promise.resolve(fallback)
  }

  inflightRequest = new Promise<GeoState>((resolve) => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const next: GeoState = {
          coords: {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          },
          isLive: true,
          status: 'granted',
          updatedAt: Date.now(),
        }
        saveGeoState(next)
        inflightRequest = null
        resolve(next)
      },
      () => {
        const fallback: GeoState = {
          coords: MRU_DEFAULT_COORDS,
          isLive: false,
          status: 'denied',
          updatedAt: Date.now(),
        }
        saveGeoState(fallback)
        inflightRequest = null
        resolve(fallback)
      },
      {
        enableHighAccuracy: false,
        timeout: 5000,
        maximumAge: 300_000,
      }
    )
  })

  return inflightRequest
}

export function buildGoogleMapsDirectionsUrl(
  origin: Coords,
  destination: Coords,
  travelMode: 'walking' | 'driving' = 'walking'
): string {
  return `https://www.google.com/maps/dir/?api=1&origin=${origin.lat},${origin.lng}&destination=${destination.lat},${destination.lng}&travelmode=${travelMode}`
}

export function useGeoLocation() {
  const [geo, setGeo] = useState<GeoState>(() => getCachedGeo())

  useEffect(() => {
    const handleUpdate = () => setGeo(getCachedGeo())
    window.addEventListener(GEO_EVENT, handleUpdate)
    window.addEventListener('storage', handleUpdate)
    return () => {
      window.removeEventListener(GEO_EVENT, handleUpdate)
      window.removeEventListener('storage', handleUpdate)
    }
  }, [])

  const refreshLocation = useCallback(() => {
    return requestUserLocation(true)
  }, [])

  return { ...geo, refreshLocation }
}

/**
 * O(N) memoized spatial sorter: computes live distance from user's location
 * for all stays in <0.1ms and keeps UI responsive with zero lag.
 */
export function useNearbyStays(stays: Stay[]) {
  const geo = useGeoLocation()

  const nearbyStays = useMemo(() => {
    if (!geo.isLive) return stays

    return stays
      .map((stay) => {
        const coords = stay.coordinates ?? MRU_DEFAULT_COORDS
        const liveDistance = haversineKm(geo.coords, coords)
        return {
          ...stay,
          distance: liveDistance,
          commute: {
            ...stay.commute,
            walkMinutes: Math.max(3, Math.round(liveDistance * 12)),
            cycleMinutes: Math.max(2, Math.round(liveDistance * 4)),
          },
        }
      })
      .sort((a, b) => a.distance - b.distance)
  }, [stays, geo.isLive, geo.coords])

  return { nearbyStays, geo }
}
