/**
 * Vercel Serverless Function: POST /api/auth
 * Minimal backend contract for Login, 3-Step Registration OTP, and OAuth handoff.
 * Core backend team can plug in Supabase / PostgreSQL / Redis OTP storage here.
 */

interface ApiReq {
  method?: string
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

  const body = req.body || {}
  const action = typeof body.action === 'string' ? body.action : ''

  if (action === 'login') {
    const email = typeof body.email === 'string' ? body.email.trim() : ''
    const password = typeof body.password === 'string' ? body.password : ''

    if (!email || !email.includes('@') || password.length < 6) {
      return res.status(400).json({
        error: 'INVALID_CREDENTIALS',
        message: 'Valid email and password (min 6 chars) are required.',
      })
    }

    return res.status(200).json({
      user: {
        email,
        name: email.split('@')[0],
      },
      token: `pgs_${Date.now().toString(36)}`,
    })
  }

  if (action === 'send-otp') {
    const email = typeof body.email === 'string' ? body.email.trim() : ''
    if (!email || !email.includes('@')) {
      return res.status(400).json({
        error: 'INVALID_EMAIL',
        message: 'A valid registered email is required to send OTP.',
      })
    }

    return res.status(200).json({
      sentTo: email,
      expiresInSeconds: 300,
    })
  }

  if (action === 'verify-otp') {
    const email = typeof body.email === 'string' ? body.email.trim() : ''
    const name = typeof body.name === 'string' ? body.name.trim() : ''
    const phone = typeof body.phone === 'string' ? body.phone.trim() : ''
    const age = Number(body.age)
    const otp = typeof body.otp === 'string' ? body.otp.trim() : ''

    if (!email || !name || !phone || !Number.isFinite(age) || !/^\d{4}$/.test(otp)) {
      return res.status(400).json({
        error: 'INVALID_REGISTRATION_PAYLOAD',
        message: 'Name, phone, age, email, and 4-digit OTP are required.',
      })
    }

    return res.status(201).json({
      user: { name, email, phone, age },
      token: `pgs_${Date.now().toString(36)}`,
    })
  }

  return res.status(400).json({
    error: 'UNSUPPORTED_ACTION',
    message: 'Supported actions: login, send-otp, verify-otp.',
  })
}
