'use client'

import { useState } from 'react'

import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Building,
  FileText,
  CheckCircle,
  Briefcase,
  ChevronDown,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import Link from '@/components/localized-link'
import Image from 'next/image'

import { useLanguage } from '@/components/language-provider'
import { MAX_RESUME_SIZE_MB, RESUME_CONSENT_VERSION } from '@/lib/resume'

const officeInfo = {
  city: 'Красноярск',
  cityEn: 'Krasnoyarsk',
  type: 'Головной офис',
  typeEn: 'Headquarters',
  address: 'ул. Ленина, 84',
  addressEn: '84 Lenina St.',
  phone: '+7(391)205-15-84',
  email: 'hr@polar-ec.ru',
  hours: 'Пн–Пт: 10:00–18:00 (время красноярское, UTC+7)',
  hoursEn: 'Mon–Fri: 10:00–18:00 (Krasnoyarsk time, UTC+7)',
  coordinates: [92.867583, 56.013528] as [number, number], // [долгота, широта]
}

const resumeErrors = {
  requiredFields: ['Заполните все обязательные поля.', 'Fill in all required fields.'],
  consentRequired: [
    'Подтвердите согласие на обработку персональных данных.',
    'Confirm your consent to personal data processing.',
  ],
  fileFormat: [
    'Допустимые форматы резюме: PDF, DOC, DOCX.',
    'Upload your resume as a PDF, DOC, or DOCX file.',
  ],
  fileSize: [
    `Файл слишком большой (максимум ${MAX_RESUME_SIZE_MB} МБ).`,
    `The file exceeds the ${MAX_RESUME_SIZE_MB} MB limit.`,
  ],
  sendFailed: [
    'Не удалось отправить резюме. Попробуйте позже.',
    'Your resume could not be sent. Please try again later.',
  ],
} as const

// Вакансии с подробным описанием
const vacancies = [
  {
    id: 1,
    titleRu: '-',
    titleEn: '-',
    locationRu: '-',
    locationEn: '-',
    experienceRu: '-',
    experienceEn: '-',
    salary: '-',
    employment: '-',
    employmentEn: '-',
    schedule: '-',
    scheduleEn: '-',
    requirementsRu: [],
    requirementsEn: [],
    dutiesRu: [],
    dutiesEn: [],
  },
]

// Карточки-заготовки без названия (например, "-") на сайте не показываем
const openVacancies = vacancies.filter((v) => v.titleRu.trim() && v.titleRu.trim() !== '-')

export default function ContactsContent() {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
    message: '',
  })
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState<keyof typeof resumeErrors | null>(null)
  const [openDetails, setOpenDetails] = useState<number | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null
    if (file && file.size > MAX_RESUME_SIZE_MB * 1024 * 1024) {
      setError('fileSize')
      e.target.value = ''
      setSelectedFile(null)
      return
    }
    setError(null)
    setSelectedFile(file)
  }

  const handleVacancyClick = (title: string) => {
    setFormData((prev) => ({ ...prev, position: title }))
    document.getElementById('application-form')?.scrollIntoView({ behavior: 'auto' })
  }

  const toggleDetails = (id: number) => {
    setOpenDetails(openDetails === id ? null : id)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    setIsSubmitting(true)
    setError(null)

    try {
      const formDataToSend = new FormData()
      formDataToSend.append('fullName', formData.fullName)
      formDataToSend.append('email', formData.email)
      formDataToSend.append('phone', formData.phone)
      formDataToSend.append('position', formData.position)
      formDataToSend.append('experience', formData.experience)
      formDataToSend.append('message', formData.message)
      formDataToSend.set('consent', new FormData(form).get('consent') ?? '')
      if (selectedFile) {
        formDataToSend.append('resume', selectedFile)
      }

      const response = await fetch('/api/send-resume', {
        method: 'POST',
        body: formDataToSend,
      })

      if (response.status === 413) {
        setError('fileSize')
        return
      }

      if (!response.ok) {
        const { code } = await response.json()
        setError(
          code === 'requiredFields' ||
            code === 'fileFormat' ||
            code === 'fileSize' ||
            code === 'consentRequired'
            ? code
            : 'sendFailed',
        )
        return
      }

      if (!(await response.json()).success) throw new Error()
      setIsSubmitted(true)
      form.reset()
      setFormData({ fullName: '', email: '', phone: '', position: '', experience: '', message: '' })
      setSelectedFile(null)
      setTimeout(() => setIsSubmitted(false), 5000)
    } catch {
      setError('sendFailed')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <section className="shell opening spread">
        <div>
          <p className="eyebrow">{t('Карьера', 'Careers')}</p>
          <h1 className="display">{t('Работа в экспедиции', 'Field careers')}</h1>
          <p className="lead">
            {t(
              'Геология, геофизика и бурение. Расскажите о своём опыте и отправьте резюме в кадровый резерв.',
              'Geology, geophysics and drilling. Tell us about your experience and send your résumé for future openings.',
            )}
          </p>
          <a className="action" href="#application-form">
            {t('Отправить резюме', 'Submit résumé')} ↓
          </a>
        </div>
        <Image
          src="/editorial/crew.webp"
          alt={t('Команда экспедиции', 'Expedition crew')}
          width={1600}
          height={1067}
          sizes="(min-width:900px) 48vw, 95vw"
          priority
        />
      </section>

      {/* Contact Form & Map */}
      <section className="pb-16">
        <div className="shell">
          {/* Карточка офиса */}
          <div className="bg-card p-6 rounded-2xl border border-border mb-8">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Building className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-semibold text-foreground">
                    {t(officeInfo.city, officeInfo.cityEn)}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {t(officeInfo.address, officeInfo.addressEn)}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-primary" />
                  <a
                    href={`tel:${officeInfo.phone.replace(/\s/g, '')}`}
                    className="hover:text-primary transition-colors"
                  >
                    {officeInfo.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4 text-primary" />
                  <a href={`mailto:${officeInfo.email}`} className="hover:text-primary transition-colors">
                    {officeInfo.email}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>{t(officeInfo.hours, officeInfo.hoursEn)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <div id="application-form" className="bg-card p-4 md:p-10 rounded-2xl border border-border">
                <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                  {t('Отправить резюме', 'Send Resume')}
                </h2>
                <p className="text-muted-foreground mb-8">
                  {t(
                    'Заполните форму и прикрепите файл с резюме. Мы рассмотрим вашу кандидатуру и свяжемся с вами.',
                    'Fill out the form and attach your resume. We will review your application and contact you.',
                  )}
                </p>

                {isSubmitted ? (
                  <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-6 text-center">
                    <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-green-500" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                      {t('Резюме отправлено!', 'Resume Sent!')}
                    </h3>
                    <p className="text-muted-foreground">
                      {t(
                        'Спасибо за интерес к нашей компании. Мы свяжемся с вами при открытии подходящей вакансии.',
                        'Thank you for your interest in our company. We will contact you when a suitable vacancy opens.',
                      )}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <Label htmlFor="fullName">{t('ФИО *', 'Full Name *')}</Label>
                      <Input
                        id="fullName"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder={t('Иванов Иван Иванович', 'Ivan Ivanov')}
                        className="bg-background"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="ivanov@example.com"
                          className="bg-background"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">{t('Телефон *', 'Phone *')}</Label>
                        <Input
                          id="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+7 (XXX) XXX-XX-XX"
                          className="bg-background"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="position">{t('Желаемая должность *', 'Desired Position *')}</Label>
                      <Input
                        id="position"
                        required
                        value={formData.position}
                        onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                        placeholder={t(
                          'Главный геолог / Геофизик / Инженер-буровик',
                          'Chief Geologist / Geophysicist / Drilling Engineer',
                        )}
                        className="bg-background"
                      />
                    </div>

                    <div>
                      <Label htmlFor="experience">{t('Опыт работы', 'Work Experience')}</Label>
                      <Textarea
                        id="experience"
                        rows={3}
                        value={formData.experience}
                        onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                        placeholder={t(
                          'Кратко опишите ваш опыт работы...',
                          'Briefly describe your work experience...',
                        )}
                        className="bg-background resize-none"
                      />
                    </div>

                    <div>
                      <Label htmlFor="resume">{t('Прикрепить резюме *', 'Attach Resume *')}</Label>
                      <div className="mt-2 flex items-center gap-4 flex-wrap">
                        <Input
                          id="resume"
                          type="file"
                          accept=".pdf,.doc,.docx"
                          required
                          onChange={handleFileChange}
                          className="flex-1 bg-background"
                        />
                        {selectedFile && (
                          <span className="text-sm text-muted-foreground flex items-center gap-1">
                            <FileText className="w-4 h-4" />
                            {selectedFile.name}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {t(
                          `Поддерживаемые форматы: PDF, DOC, DOCX (до ${MAX_RESUME_SIZE_MB} МБ)`,
                          `Supported formats: PDF, DOC, DOCX (up to ${MAX_RESUME_SIZE_MB} MB)`,
                        )}
                      </p>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex items-start gap-2">
                        <input
                          id="resume-consent"
                          name="consent"
                          type="checkbox"
                          value={RESUME_CONSENT_VERSION}
                          required
                          className="mt-0.5 size-4 shrink-0 accent-primary"
                        />
                        <label htmlFor="resume-consent">
                          {t(
                            'Даю согласие на обработку персональных данных для рассмотрения резюме.',
                            'I consent to the processing of my personal data for the review of my application.',
                          )}
                        </label>
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 pl-6">
                        <Link
                          href="/privacy/consent"
                          target="_blank"
                          rel="noopener"
                          className="text-accent-foreground underline underline-offset-2"
                        >
                          {t('Текст согласия', 'Read the consent')}
                        </Link>
                        <Link
                          href="/privacy"
                          target="_blank"
                          rel="noopener"
                          className="text-accent-foreground underline underline-offset-2"
                        >
                          {t('Политика конфиденциальности', 'Privacy policy')}
                        </Link>
                      </div>
                    </div>

                    <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2" />
                          {t('Отправка...', 'Sending...')}
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-2" />
                          {t('Отправить резюме', 'Send Resume')}
                        </>
                      )}
                    </Button>

                    {error && (
                      <p role="alert" className="text-red-500 text-sm text-center">
                        {t(resumeErrors[error][0], resumeErrors[error][1])}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>

            {/* Map */}
            <div>
              <div className="bg-card p-6 rounded-2xl border border-border h-full">
                <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                  {t('Жизнь в экспедиции', 'Field life')}
                </h2>
                <Image
                  src="/images/site/helicopter-loading.jpg"
                  width={1600}
                  height={1067}
                  sizes="(min-width:900px) 40vw, 95vw"
                  alt={t('Погрузка вертолёта', 'Loading the helicopter')}
                />
                <p className="lead">
                  {t(
                    'Снабжение удалённых участков начинается с мобилизации техники, оборудования и полевой команды.',
                    'Remote operations begin with mobilising the field crew, vehicles and equipment.',
                  )}
                </p>
                <Image
                  src="/images/site/camp-aerial.jpg"
                  width={1600}
                  height={1200}
                  sizes="(min-width:900px) 40vw, 95vw"
                  alt={t('Полевой лагерь', 'Field camp')}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vacancies Section */}
      <section className="py-20 bg-card">
        <div className="shell">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Briefcase className="w-6 h-6 text-primary" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              {t('Актуальные вакансии', 'Current Openings')}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t('Отдел кадров · hr@polar-ec.ru', 'HR · hr@polar-ec.ru')}
            </p>
          </div>

          {openVacancies.length === 0 && (
            <p className="text-center text-muted-foreground max-w-xl mx-auto">
              {t(
                'Сейчас открытых вакансий нет. Отправьте резюме через форму выше — мы свяжемся с вами, когда появится подходящая позиция.',
                'There are no open positions right now. Send your resume using the form above and we will contact you when a suitable position opens.',
              )}
            </p>
          )}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {openVacancies.map((vacancy) => (
              <div
                key={vacancy.id}

                className="bg-background rounded-2xl border border-border overflow-hidden hover:border-primary/30 transition-all group"
              >
                <div className="p-6">
                  {/* Заголовок и зарплата */}
                  <div className="flex justify-between items-start gap-4 mb-3">
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      {t(vacancy.titleRu, vacancy.titleEn)}
                    </h3>
                    <span className="text-lg font-bold text-primary whitespace-nowrap">{vacancy.salary}</span>
                  </div>

                  {/* Информация о работе */}
                  <div className="space-y-2 mb-4 pb-4 border-b border-border">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span>{t(vacancy.locationRu, vacancy.locationEn)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 text-primary" />
                      <span>
                        {t('Опыт:', 'Experience:')} {t(vacancy.experienceRu, vacancy.experienceEn)}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-2">
                      <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                        {t(vacancy.employment, vacancy.employmentEn)}
                      </span>
                      <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                        {t(vacancy.schedule, vacancy.scheduleEn)}
                      </span>
                    </div>
                  </div>

                  {/* Требования (аккордеон) */}
                  <div className="mb-4">
                    <button
                      onClick={() => toggleDetails(vacancy.id)}
                      className="w-full flex items-center justify-between text-sm font-semibold text-foreground hover:text-primary transition-colors"
                    >
                      <span>{t('Требования', 'Requirements')}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${openDetails === vacancy.id ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {openDetails === vacancy.id && (
                      <div className="mt-3 space-y-2 pl-2">
                        {vacancy.requirementsRu.map((req, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 shrink-0" />
                            <span>{t(req, vacancy.requirementsEn[idx])}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Обязанности (аккордеон) */}
                  <div className="mb-5">
                    <button
                      onClick={() => toggleDetails(vacancy.id + 100)}
                      className="w-full flex items-center justify-between text-sm font-semibold text-foreground hover:text-primary transition-colors"
                    >
                      <span>{t('Обязанности', 'Responsibilities')}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${openDetails === vacancy.id + 100 ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {openDetails === vacancy.id + 100 && (
                      <div className="mt-3 space-y-2 pl-2">
                        {vacancy.dutiesRu.map((duty, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 shrink-0" />
                            <span>{t(duty, vacancy.dutiesEn[idx])}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Кнопка отклика */}
                  <Button
                    variant="outline"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                    onClick={() => handleVacancyClick(t(vacancy.titleRu, vacancy.titleEn))}
                  >
                    {t('Откликнуться', 'Apply Now')}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
