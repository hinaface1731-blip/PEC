'use client'
import { engineeringSroMembership as record } from '@/lib/company-licenses'
import { useLanguage } from '@/components/language-provider'
import Link from '@/components/localized-link'
export function LicensesSection() {
  const { t } = useLanguage()
  return (
    <section className="paper">
      <div className="shell block-space spread">
        <h2 className="heading">{t('Лицензии и допуски', 'Licences and permits')}</h2>
        <div className="index-links">
          <a href={record.registryUrl}>
            {t('СРО «ЭкспертИзыскания» · № ', 'ExpertIzyskaniya SRO · No. ')}
            {record.number} ↗
          </a>
          <Link href="/services/survey#license">{t('Маркшейдерские работы', 'Mine surveying')} ↗</Link>
          <Link href="/investors#licenses">{t('Недропользование', 'Subsoil use')} ↗</Link>
        </div>
      </div>
    </section>
  )
}
