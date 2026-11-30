/**
 * Vercel Serverless Function: POST /api/enquiries
 * Authenticated student-to-caretaker enquiry endpoint.
 */

interface ApiReq {
  method?: string
  headers: Record<string, string | string[] | undefined>
  body?: Record<string, unknown>
}

interface ApiRes {
  status: (code: number) => ApiRes
  json: (body: unknown) => void
}

export default function handler(req: ApiReq, res: ApiRes) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'METHOD_NOT_ALLOWED' })
  }

  const authHeader = req.headers['authorization']
  const token =
    typeof authHeader === 'string'
      ? authHeader.replace(/^Bearer\s+/i, '').trim()
      : ''

  if (!token || !token.startsWith('pgs_')) {
    return res.status(401).json({
      error: 'AUTH_REQUIRED',
      message: 'Please log in before contacting a property caretaker.',
    })
  }

  const body = req.body || {}
  const stayId = typeof body.stayId === 'string' ? body.stayId.trim() : ''
  const phone = typeof body.phone === 'string' ? body.phone.replace(/\D/g, '') : ''

  if (!stayId || phone.length < 10) {
    return res.status(400).json({
      error: 'INVALID_ENQUIRY',
      message: 'Valid stayId and 10-digit student phone number are required.',
    })
  }

  return res.status(201).json({
    enquiryId: `enq_${Date.now().toString(36)}`,
    stayId,
    status: 'submitted',
    createdAt: new Date().toISOString(),
  })
}
