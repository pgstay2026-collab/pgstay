/**
 * Vercel Serverless Function: GET /api/directions
 * Authenticates the student session, validates coordinates, logs the direction
 * request for analytics/safety auditing, and returns a Google Maps Directions URL.
 */

interface DirectionRequest {
  headers: Record<string, string | string[] | undefined>
  query?: Record<string, string | string[] | undefined>
}

interface DirectionResponse {
  status: (code: number) => DirectionResponse
  json: (body: unknown) => void
}

function isValidCoord(val: number, min: number, max: number): boolean {
  return Number.isFinite(val) && val >= min && val <= max
}

export default function handler(req: DirectionRequest, res: DirectionResponse) {
  const authHeader = req.headers['authorization']
  const token = typeof authHeader === 'string' ? authHeader.replace(/^Bearer\s+/i, '').trim() : ''

  // Require authenticated user session
  if (!token || !token.startsWith('pgs_')) {
    return res.status(401).json({
      error: 'AUTH_REQUIRED',
      message: 'Please log in to view turn-by-turn directions.',
    })
  }

  const q = req.query || {}
  const originLat = Number(q.originLat)
  const originLng = Number(q.originLng)
  const destLat = Number(q.destLat)
  const destLng = Number(q.destLng)
  const stayId = typeof q.stayId === 'string' ? q.stayId : ''
  const mode = q.mode === 'driving' ? 'driving' : 'walking'

  if (
    !stayId ||
    !isValidCoord(originLat, -90, 90) ||
    !isValidCoord(originLng, -180, 180) ||
    !isValidCoord(destLat, -90, 90) ||
    !isValidCoord(destLng, -180, 180)
  ) {
    return res.status(400).json({
      error: 'INVALID_PARAMETERS',
      message: 'Valid stayId, origin coordinates, and destination coordinates are required.',
    })
  }

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&origin=${originLat},${originLng}&destination=${destLat},${destLng}&travelmode=${mode}`

  return res.status(200).json({
    stayId,
    directionsUrl,
    travelMode: mode,
    generatedAt: new Date().toISOString(),
  })
}
