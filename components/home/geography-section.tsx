'use client'
import { useState } from 'react'
import { useLanguage } from '@/components/language-provider'
import { YandexMap } from '@/components/yandex-map-v3'
import { projectRegions, projects } from '@/lib/projects'
import { projectPath, related } from '@/lib/portfolio'
import Link from '@/components/localized-link'
import type { MapPoint } from '@/lib/ymaps3'
export function GeographySection() {
  const { t } = useLanguage()
  const [index, set] = useState(0)
  const current = projectRegions[index]
  const items = projects.filter((p) => p.location === current.ru)
  const types = Array.from(new Set(items.flatMap(related)))
  const points: MapPoint[] = [
    ...projectRegions.map((r, i) => ({
      coordinates: r.coordinates,
      title: t(r.ru, r.en),
      label: String(r.projectCount),
      size: 36,
      color: i === index ? '#a23c00' : '#14232e',
      onSelect: () => set(i),
    })),
    {
      coordinates: [92.867583, 56.013528],
      title: t('Офис · Красноярск', 'Office · Krasnoyarsk'),
      color: '#286e91',
    },
    { coordinates: [102.4722, 71.9806], title: t('База · Хатанга', 'Base · Khatanga'), color: '#286e91' },
  ]
  return (
    <section className="shell block-space geography">
      <div className="section-title">
        <h2 className="heading">{t('География работ', 'Project areas')}</h2>
        <p>
          {t(
            'Таймыр показан отдельно в составе Красноярского края. Точки обозначают территории, без привязки к скважинам.',
            'Taimyr is listed separately within Krasnoyarsk Krai. Markers represent areas, not drill sites.',
          )}
        </p>
      </div>
      <div className="spread">
        <div className="territories">
          {projectRegions.map((r, i) => (
            <button
              key={r.ru}
              aria-pressed={i === index}
              onClick={() => {
                set(i)
                if (matchMedia('(max-width:899px)').matches)
                  document.getElementById('selected-area')?.scrollIntoView({ block: 'nearest' })
              }}
            >
              {t(r.ru, r.en)}
              <span>{r.projectCount}</span>
            </button>
          ))}
        </div>
        <div id="selected-area" aria-live="polite">
          <h3>{t(current.ru, current.en)}</h3>
          <p className="fine">{types.map((s) => t(s.titleRu, s.titleEn)).join(' · ')}</p>
          <div className="places">
            {items.map((p) => (
              <Link key={p.id} href={projectPath(p)}>
                {t(p.title, p.titleEn)} ↗
              </Link>
            ))}
          </div>
          <p className="fine">
            {t(
              'Цифры — проекты в портфолио. Синие точки — офис в Красноярске и база в Хатанге.',
              'Numbers count published projects. Blue markers locate our Krasnoyarsk office and Khatanga base.',
            )}
          </p>
        </div>
      </div>
      <YandexMap points={points} center={[112, 65]} fitPoints zoom={3} height={416} />
    </section>
  )
}
