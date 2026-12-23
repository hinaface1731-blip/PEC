import type { NextRequest } from 'next/server'

// Per-instance limit. No form fields or attachments are stored.
const windows = new Map<string, { until: number; count: number }>()
export function guard(request: NextRequest) {
  const size = Number(request.headers.get('content-length'))
  if (size > 4400000) return Response.json({ code: 'fileSize' }, { status: 413 })
  if (!request.headers.get('content-type')?.startsWith('multipart/form-data'))
    return Response.json({ code: 'requiredFields' }, { status: 415 })
  const now = Date.now()
  const key = request.headers.get('x-vercel-forwarded-for') || request.headers.get('x-real-ip') || 'local'
  const entry = windows.get(key)
  if (entry && now < entry.until) {
    if (++entry.count > 5) return Response.json({ code: 'rate' }, { status: 429 })
  } else {
    if (windows.size >= 5000) for (const [id, value] of windows) if (value.until <= now) windows.delete(id)
    if (windows.size >= 5000) return Response.json({ code: 'rate' }, { status: 429 })
    windows.set(key, { until: now + 60000, count: 1 })
  }
}
export const validEmail = (s: string) => s.length <= 254 && /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/u.test(s)
export const mailReady = () => Boolean(process.env.SMTP_USER && process.env.SMTP_PASSWORD)
export async function attachmentFor(file: File) {
  const content = Buffer.from(await file.arrayBuffer())
  const ext = file.name.split('.').pop()?.toLowerCase()
  const signature = content.subarray(0, 8).toString('hex')
  const valid =
    ext === 'pdf'
      ? signature.startsWith('255044462d')
      : ext === 'doc'
        ? signature === 'd0cf11e0a1b11ae1'
        : ext === 'docx' && signature.startsWith('504b0304') && content.includes('word/document.xml')
  if (!valid) return null
  return { filename: file.name.replace(/[^\p{L}\p{N}_. -]/gu, '_'), content }
}
