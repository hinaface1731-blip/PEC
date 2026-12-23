'use client'

import { ArrowRight, AudioLines, Compass, Ruler, Layers3, MoveDownRight } from 'lucide-react'
import Link from '@/components/localized-link'
import { useLanguage } from '@/components/language-provider'
import {
  geophysicsMethods,
  geophysicsMethodIds,
  geophysicsPath,
  type GeophysicsMethod,
} from '@/lib/geophysics-methods'
import { GeophysicsSectionViewer } from './geophysics-section-viewer'

const fieldNotes = {
  electrical: [
    'Для АМТЗ в каталоге ПЭК указана станция NORD с двумя электрическими и тремя магнитными каналами, для ЗСБ — комплект «Цикл-8». При обработке АМТЗ проверяют согласованность каналов и уровень помех. Для ЗСБ оценивают повторяемость спадов. Глубинность модели зависит от диапазона измерений и проводимости среды.',
    'PEC lists a five-channel NORD station for AMT and a Cycle-8 system for TEM. AMT quality checks address channel consistency and noise. TEM checks focus on repeatability of decay curves. Depth of investigation depends on measurement range and subsurface conductivity.',
  ],
  magnetic: [
    'В каталоге ПЭК представлен магнитометр MiniMag. При наземной съёмке проверяют временные вариации и невязки на пересечениях профилей. Металлические объекты рядом с датчиком могут искажать поле.',
    'The equipment catalogue includes the MiniMag magnetometer. Ground surveys require checks for temporal variations and line crossover errors. Nearby metal objects can distort the measured field.',
  ],
  logging: [
    'Для привязки измерений к разрезу учитывают глубину и траекторию ствола. Сопоставляют повторные записи и интервалы изменения диаметра. Влияние обсадки и скважинной жидкости зависит от типа зонда. В каталоге ПЭК есть инклинометр ИГТ-43.',
    'Depth and borehole trajectory tie logs to the geological section. Repeat runs and diameter changes help identify unreliable intervals. Casing and fluid effects depend on the probe. PEC lists an IGT-43 inclinometer.',
  ],
  software: [
    'Перед интерпретацией сверяют координаты, единицы измерения и полевые журналы. При инверсии оценивают расхождение расчётного и наблюдённого откликов. Несколько моделей могут объяснять одни и те же измерения.',
    'Coordinates, units and field logs are checked before interpretation. Inversion involves comparing predicted and measured responses. Multiple models can fit the same observations.',
  ],
} as const

const icons = { electrical: AudioLines, magnetic: Compass, logging: Ruler, software: Layers3 }

const cardDescriptions = {
  electrical: ['АМТЗ, ЗСБ, ВП и электротомография', 'AMT, TEM, IP and resistivity imaging'],
  magnetic: ['Наземная и аэромагнитная съёмка с БПЛА', 'Ground and drone magnetic surveys'],
  logging: ['Каротажные кривые и траектории скважин', 'Borehole logs and deviation surveys'],
  software: ['Проверка, инверсия и интерпретация', 'Quality control, inversion and interpretation'],
} as const

export function GeophysicsMethodLinks({ current }: { current?: GeophysicsMethod }) {
  const { t } = useLanguage()

  return (
    <section
      id="methods"
      aria-labelledby="geophysics-method-links"
      className="scroll-mt-24 border-y border-border bg-card py-12 sm:py-16"
    >
      <div className="shell">
        <h2 id="geophysics-method-links" className="mb-6 text-2xl font-bold sm:text-3xl">
          {current
            ? t('Другие направления геофизики', 'Related geophysical services')
            : t('Направления геофизики', 'Geophysical services')}
        </h2>
        <div className={`grid gap-3 sm:grid-cols-2 ${current ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
          {geophysicsMethodIds
            .filter((id) => id !== current)
            .map((id) => {
              const Icon = icons[id]
              return (
                <Link
                  key={id}
                  href={`${geophysicsPath}/${id}`}
                  className="group flex min-w-0 flex-col rounded-2xl border border-border bg-background p-5 transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <Icon aria-hidden="true" className="size-6 text-accent-foreground" />
                    <ArrowRight
                      aria-hidden="true"
                      className="size-5 text-muted-foreground transition-transform motion-safe:group-hover:translate-x-1"
                    />
                  </div>
                  <h3 className="font-bold leading-snug">{t(...geophysicsMethods[id].title)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {t(cardDescriptions[id][0], cardDescriptions[id][1])}
                  </p>
                </Link>
              )
            })}
        </div>
      </div>
    </section>
  )
}

export function GeophysicsMethodContent({ method }: { method: GeophysicsMethod }) {
  const { t } = useLanguage()
  const { title, summary, techniques, delivery, note } = geophysicsMethods[method]

  return (
    <>
      <section className="paper opening">
        <div className="shell">
          <div className="max-w-3xl">
            <nav
              aria-label={t('Путь к странице', 'Breadcrumb')}
              className="mb-4 flex flex-wrap items-center gap-2 text-sm text-muted-foreground"
            >
              <Link href="/" className="hover:text-accent-foreground">
                {t('Главная', 'Home')}
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/services" className="hover:text-accent-foreground">
                {t('Услуги', 'Services')}
              </Link>
              <span aria-hidden="true">/</span>
              <Link href={geophysicsPath} className="hover:text-accent-foreground">
                {t('Геофизика', 'Geophysics')}
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-foreground">
                {t(...title)}
              </span>
            </nav>
            <div className="mb-6 flex flex-wrap items-center gap-4 sm:flex-nowrap">
              <h1 className="heading">{t(...title)}</h1>
            </div>
            <p className="text-xl leading-relaxed text-muted-foreground">{t(...summary)}</p>
          </div>
        </div>
      </section>

      <div className="shell grid gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,4fr)_minmax(0,5fr)] lg:items-start lg:gap-12">
        <div className="min-w-0 lg:col-start-2 lg:row-start-1">
          <GeophysicsSectionViewer key={method} method={method} />
        </div>
        <section aria-labelledby="geophysics-techniques" className="lg:col-start-1 lg:row-start-1">
          <h2 id="geophysics-techniques" className="mb-4 text-2xl font-bold sm:text-3xl">
            {method === 'software'
              ? t('Этапы обработки', 'Processing steps')
              : t('Методы измерений', 'Survey techniques')}
          </h2>
          <dl className="divide-y divide-border">
            {techniques.map(({ name, detail }) => (
              <div key={name[1]} className="py-4">
                <dt className="font-bold">{t(...name)}</dt>
                <dd className="mt-2 leading-relaxed text-muted-foreground">{t(...detail)}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-6 mb-3 text-xl font-bold">
            {t('Контроль качества и ограничения', 'Quality control and limitations')}
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            {t(fieldNotes[method][0], fieldNotes[method][1])}
          </p>
        </section>
      </div>

      <section className="shell pb-12 sm:pb-16" aria-labelledby="geophysics-delivery">
        <div className="grid gap-6 rounded-3xl border border-border bg-card p-5 sm:p-8 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div>
            <h2 id="geophysics-delivery" className="mb-4 text-2xl font-bold">
              {t('Что получает заказчик', 'What the client receives')}
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
              {delivery.map((item) => (
                <li key={item[1]}>{t(...item)}</li>
              ))}
            </ul>
          </div>
          <div className="flex items-start gap-3 rounded-xl bg-muted p-4 text-sm leading-relaxed text-foreground sm:p-5">
            <MoveDownRight aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent-foreground" />
            <p>{t(...note)}</p>
          </div>
        </div>
      </section>
      <div className="shell actions mb-12">
        {method !== 'magnetic' && (
          <Link
            className="textlink"
            href={method === 'logging' ? '/projects/marsianskaya' : '/projects/shirotnye'}
          >
            {method === 'logging'
              ? t('Каротаж · Марсианская', 'Borehole surveys · Marsianskaya')
              : t('АМТЗ и ЗСБ · Широтные', 'AMT and TEM · Shirotnye')}{' '}
            ↗
          </Link>
        )}
        <Link href="/equipment" className="textlink">
          {t('Аппаратура', 'Equipment')} ↗
        </Link>
        <Link className="action" href="/contacts#brief">
          {t('Обсудить проект', 'Discuss a project')} ↗
        </Link>
      </div>
      <GeophysicsMethodLinks current={method} />
    </>
  )
}
