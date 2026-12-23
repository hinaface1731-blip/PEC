'use client'
import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from '@/components/localized-link'
import { useLanguage } from '@/components/language-provider'
import { services } from '@/lib/services'
export function ServicesSection({ variant = 'section' }: { variant?: 'section' | 'page' }) {
  const { t } = useLanguage()
  const [index, select] = useState(0)
  const service = services[index]
  const Title = variant === 'page' ? 'h1' : 'h2'
  return (
    <section className="paper" id="services">
      <div className={'shell block-space ' + (variant === 'page' ? 'opening' : '')}>
        <div className="section-title">
          <Title className="heading">{t('Направления работ', 'Our services')}</Title>
          <Link href="/services/geophysics/electrical" className="textlink">
            {t('АМТЗ и электроразведка', 'AMT and electrical surveys')} ↗
          </Link>
        </div>
        <div className="service-index">
          <div>
            {services.map((s, i) => (
              <Link
                key={s.href}
                className="service-row"
                href={s.href}
                data-selected={i === index}
                onMouseEnter={() => select(i)}
                onFocus={() => select(i)}
              >
                <span className="number">0{i + 1}</span>
                <span>
                  {t(s.titleRu, s.titleEn)}
                  <small>{t(s.descRu, s.descEn)}</small>
                </span>
                <ArrowUpRight size={19} />
              </Link>
            ))}
          </div>
          <Link className="service-preview" href={service.href}>
            <div className="frame">
              <Image
                key={service.image}
                src={service.image}
                alt=""
                fill
                sizes="(min-width:1440px) 660px, 48vw"
                className="object-cover"
              />
            </div>
            <div>
              <p>{t(service.descRu, service.descEn)}</p>
              <ArrowUpRight />
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}
