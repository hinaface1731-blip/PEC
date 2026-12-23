import type { NextRequest } from 'next/server'
import { BRIEF_CONSENT, BRIEF_LIMIT_MB, enquiryFields } from '@/lib/enquiry'
import { createTransport, headerSafe, renderTable } from '@/lib/mail'
import { attachmentFor, guard, mailReady, validEmail } from '@/lib/submission'

function fail(code: string, status = 400) {
  return Response.json({ code }, { status })
}

export async function POST(request: NextRequest) {
  const limited = guard(request)
  if (limited) return limited
  const form = await request.formData().catch(() => null)
  if (!form || form.get('website') || form.get('consent') !== BRIEF_CONSENT) return fail('invalid')
  const field = (key: string) => String(form.get(key) ?? '').trim()
  const email = field('email')
  if (
    !field('name') ||
    !field('task') ||
    !validEmail(email) ||
    enquiryFields.some(([key]) => field(key).length > (key === 'task' ? 4000 : 254))
  )
    return fail('invalid')
  const file = form.get('brief')
  if (typeof file === 'string') return fail('format')
  if (file && file.size > BRIEF_LIMIT_MB * 1024 * 1024) return fail('fileSize', 413)
  const attachment = file && file.size ? await attachmentFor(file) : null
  if (file && file.size && !attachment) return fail('format')
  if (!mailReady()) return fail('unavailable', 503)
  const rows: Array<[string, string]> = enquiryFields.map(([key, label]) => [label, field(key)])
  rows.push(['Согласие', BRIEF_CONSENT + ' · ' + new Date().toISOString()])
  try {
    const sent = await createTransport().sendMail({
      from: process.env.SMTP_USER,
      to: process.env.PROJECT_EMAIL || 'info@polar-ec.ru',
      replyTo: email,
      subject: 'Заявка на проект — ' + headerSafe(field('company') || field('name')),
      text: rows.map((row) => row.join(' — ')).join('\n'),
      html: renderTable('Обсудить проект', rows),
      attachments: attachment ? [attachment] : [],
    })
    if (!sent.accepted.length) return fail('unavailable', 502)
    return Response.json({ success: true })
  } catch {
    return fail('unavailable', 502)
  }
}
