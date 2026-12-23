'use client'
import { useState, type FormEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import Link from '@/components/localized-link'
import { personalDataOperator as company } from '@/lib/personal-data-operator'
import { BRIEF_CONSENT, BRIEF_LIMIT_MB, enquiryFields } from '@/lib/enquiry'
import { services } from '@/lib/services'
import { YandexMap } from '@/components/yandex-map-v3'

const office: [number, number] = [92.867583, 56.013528]
export default function Enquiries() {
  const { t } = useLanguage()
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState('')
  const [success, setSuccess] = useState(false)
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    setSuccess(false)
    setResult('')
    setBusy(true)
    try {
      const response = await fetch('/api/enquiry', { method: 'POST', body: data })
      const reply = await response.json().catch(() => ({}))
      if (response.status === 413 || reply.code === 'format')
        setResult(t('Приложите PDF, DOC или DOCX до 4 МБ.', 'Attach a PDF, DOC or DOCX up to 4 MB.'))
      else if (response.status === 429)
        setResult(t('Много попыток. Повторите через минуту.', 'Too many requests. Retry in a minute.'))
      else if (response.status === 400)
        setResult(
          t('Проверьте имя, почту, описание и согласие.', 'Check your name, email, brief and consent.'),
        )
      else if (!response.ok || !reply.success) throw new Error()
      else {
        form.reset()
        setSuccess(true)
        setResult(t('Заявка отправлена.', 'Your enquiry has been sent.'))
      }
    } catch {
      setResult(
        t(
          'Заявка не отправлена. Напишите на info@polar-ec.ru.',
          'Unable to send. Please email info@polar-ec.ru.',
        ),
      )
    } finally {
      setBusy(false)
    }
  }
  return (
    <section className="shell opening contact-grid">
      <div>
        <h1 className="display">{t('Контакты', 'Contact us')}</h1>
        <p className="lead">{t(company.nameRu, company.nameEn)}</p>
        <address className="office">
          <a href="tel:+73912051584">+7 (391) 205-15-84</a>
          <a href="mailto:info@polar-ec.ru">info@polar-ec.ru</a>
          <p>
            {t('Офис в Красноярске, ул. Ленина, 84', 'Office at 84 Lenina St., Krasnoyarsk')}
            <br />
            {t('Пн–Пт, 10:00–18:00 (UTC+7)', 'Mon–Fri, 10:00–18:00 (UTC+7)')}
          </p>
          <a className="textlink" href="https://yandex.ru/maps/?text=Красноярск%20Ленина%2084">
            {t('На Яндекс Картах', 'Open in Yandex Maps')} ↗
          </a>
        </address>
        <YandexMap
          points={[{ coordinates: office, title: t('Офис', 'Office'), color: '#14232e' }]}
          center={office}
          zoom={16}
          height={260}
        />
        <p className="fine">
          {t('ИНН', 'TIN')} {company.inn} · {t('ОГРН', 'OGRN')} {company.ogrn}
        </p>
        <Link className="textlink" href="/career">
          {t('Вакансии и резюме', 'Jobs and résumés')} ↗
        </Link>
      </div>
      <form className="enquiry" id="brief" onSubmit={submit}>
        <h2 className="heading">{t('Обсудить проект', 'Discuss a project')}</h2>
        <p>{t('Обязательные поля отмечены звёздочкой.', 'Required fields are marked with an asterisk.')}</p>
        <input type="hidden" name="website" defaultValue="" />
        {enquiryFields.map(([key, ru, en]) => {
          const required = ['name', 'email', 'task'].includes(key)
          return (
            <label key={key} className={key === 'task' ? 'wide' : ''}>
              {t(ru, en)}
              {required ? ' *' : ''}
              {key === 'task' ? (
                <textarea name={key} rows={4} maxLength={4000} required />
              ) : key === 'service' ? (
                <select name={key}>
                  <option value="">{t('Выберите услугу', 'Select service')}</option>
                  {services.map((s) => (
                    <option key={s.href} value={s.titleRu}>
                      {t(s.titleRu, s.titleEn)}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  name={key}
                  maxLength={254}
                  required={required}
                  type={key === 'email' ? 'email' : key === 'phone' ? 'tel' : 'text'}
                />
              )}
            </label>
          )
        })}
        <label className="wide">
          {t('Техническое задание', 'Attachment')} · PDF, DOC, DOCX · {BRIEF_LIMIT_MB} {t('МБ', 'MB')}
          <input type="file" name="brief" accept=".pdf,.doc,.docx" />
        </label>
        <label className="wide consent">
          <input type="checkbox" name="consent" value={BRIEF_CONSENT} required />
          <span>
            {t(
              'Соглашаюсь на обработку указанных данных ПЭК для ответа на заявку в соответствии с ',
              'I consent to PEC processing the submitted data to respond to my enquiry under the ',
            )}
            <Link href="/privacy" target="_blank">
              {t('политикой обработки данных', 'privacy policy')}
            </Link>
            . *
          </span>
        </label>
        <button className="action wide" disabled={busy}>
          {busy ? t('Отправка…', 'Sending…') : t('Отправить заявку', 'Send enquiry')}{' '}
          <ArrowUpRight size={18} />
        </button>
        <p className="wide" role="status" data-success={success}>
          {result}
        </p>
      </form>
    </section>
  )
}
