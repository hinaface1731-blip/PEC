'use client'
import { useState } from 'react'
import Image from 'next/image'
import Link from '@/components/localized-link'
import { useLanguage } from '@/components/language-provider'
const stages = [
  [
    'Анализ материалов',
    'Data review',
    'consulting',
    '/images/service-illustrations/field-office.webp',
    'Сопоставляем карты, отчёты и результаты прошлых сезонов. Выделяем участки, где данных недостаточно.',
    'We compare maps, reports and earlier survey results to identify gaps in coverage.',
  ],
  [
    'Проектирование',
    'Programme design',
    'consulting',
    '/images/site/survey-area.jpg',
    'Определяем методы, объёмы работ и порядок контроля качества.',
    'We define methods, scope and quality controls.',
  ],
  [
    'Мобилизация',
    'Mobilisation',
    'logistics',
    '/editorial/winter.webp',
    'Планируем завоз техники и снабжение лагеря с учётом сезона и доступных маршрутов.',
    'Seasonal access determines equipment transport and camp supply routes.',
  ],
  [
    'Геология',
    'Geological mapping',
    'geological',
    '/editorial/sample.webp',
    'Описываем обнажения и отбираем пробы. По наблюдениям уточняем границы пород.',
    'Outcrop descriptions and samples refine geological contacts.',
  ],
  [
    'Геофизика',
    'Geophysical surveys',
    'geophysics',
    '/images/geophysics.jpg',
    'Сопоставляем физические свойства пород с геологической картой. Выбираем участки для проверки аномалий.',
    'Physical properties are compared with the geological map to prioritise anomalies for testing.',
  ],
  [
    'Бурение и горные работы',
    'Drilling and trenching',
    'drilling',
    '/editorial/field.webp',
    'Скважины и канавы позволяют проверить строение участка. Документируем керн и стенки выработок.',
    'Drill holes and trenches test the geological interpretation. We log the core and trench walls.',
  ],
  [
    'Лаборатория',
    'Laboratory testing',
    'lab',
    '/images/site/lab-analysis.jpg',
    'Готовим пробы к анализу. Связываем результаты с местами отбора по номерам проб.',
    'We prepare samples for analysis and link results to collection points using sample IDs.',
  ],
  [
    'Интерпретация',
    'Interpretation',
    'geophysics/software',
    '/images/site/core-logging.jpg',
    'Увязываем результаты измерений с опробованием и данными скважин.',
    'We reconcile survey measurements with sampling results and drill logs.',
  ],
  [
    'Моделирование',
    'Geological modelling',
    'consulting',
    '/images/service-illustrations/field-office.webp',
    'Строим каркасные и блочные модели по согласованным геологическим границам.',
    'We build wireframes and block models using interpreted geological boundaries.',
  ],
  [
    'Подсчёт и защита запасов',
    'Reserve estimation and review',
    'consulting',
    '/images/site/core-boxes.jpg',
    'Готовим отчёт, таблицы подсчёта и графические приложения для рассмотрения в ГКЗ или ТКЗ.',
    'We prepare reports, estimation tables and drawings for review by the reserves commission.',
  ],
]
export function CycleSection() {
  const { t } = useLanguage()
  const [index, set] = useState(5)
  const [ru, en, slug, image, body, bodyEn] = stages[index]
  return (
    <section className="cycle">
      <div className="shell block-space">
        <div className="section-title">
          <h2 className="heading">{t('Цикл геологоразведки', 'Exploration workflow')}</h2>
          <p>
            {t(
              'Этапы могут идти параллельно и повторяться. Состав работ зависит от задачи.',
              'Stages may overlap or repeat. The project objectives determine the scope.',
            )}
          </p>
        </div>
        <div className="cycle-layout">
          <div className="stage-list">
            {stages.map(([r, e], i) => (
              <button
                key={e}
                onClick={() => {
                  set(i)
                  if (matchMedia('(max-width:700px)').matches)
                    document.getElementById('stage-preview')?.scrollIntoView({ block: 'nearest' })
                }}
                aria-pressed={i === index}
              >
                <span className="number">{String(i + 1).padStart(2, '0')}</span>
                {t(r, e)}
              </button>
            ))}
          </div>
          <div className="stage-preview" id="stage-preview" aria-live="polite">
            <div className="frame">
              <Image src={image} alt="" fill sizes="(min-width:900px) 54vw, 95vw" className="object-cover" />
            </div>
            <Link href={'/services/' + slug}>{t(ru, en)} ↗</Link>
            <p>{t(body, bodyEn)}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
