/**
 * Vercel Serverless Function: GET /api/stays
 * Minimal spatial & filter endpoint ready for PostGIS/Supabase migration.
 */

interface ApiReq {
  method?: string
  query?: Record<string, string | string[] | undefined>
}

interface ApiRes {
  status: (code: number) => ApiRes
  json: (body: unknown) => void
}

export default function handler(req: ApiReq, res: ApiRes) {
  if (req.method && req.method !== 'GET') {
    return res.status(405).json({ error: 'METHOD_NOT_ALLOWED' })
  }

  const q = req.query || {}
  const lat = Number(q.lat ?? 17.5565)
  const lng = Number(q.lng ?? 78.4485)
  const limit = Math.min(50, Math.max(1, Number(q.limit ?? 20)))

  return res.status(200).json({
    center: {
      lat: Number.isFinite(lat) ? lat : 17.5565,
      lng: Number.isFinite(lng) ? lng : 78.4485,
    },
    limit,
    source: 'pgstay-minimal-api',
    note: 'Replace with PostgreSQL + PostGIS ST_DWithin query in Phase 2.',
  })
}
