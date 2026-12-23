'use client'
import { usePathname, useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from '@/components/localized-link'
import { useLanguage } from '@/components/language-provider'
import { projectRegions, projects } from '@/lib/projects'
import { projectPath, related, workTypes, years } from '@/lib/portfolio'

const clients = Array.from(new Map(projects.map((p) => [p.clientEn, p])).values())
const dates = Array.from(new Set(projects.flatMap(years)))
  .sort()
  .reverse()
function Catalogue({ query }: { query: URLSearchParams }) {
  const { t } = useLanguage()
  const path = usePathname()
  const fields = [
    { id: 'area', title: t('Территория', 'Area'), options: projectRegions.map((r) => [r.en, t(r.ru, r.en)]) },
    {
      id: 'work',
      title: t('Виды работ', 'Work type'),
      options: workTypes.map((s) => [s.href.split('/')[2], t(s.titleRu, s.titleEn)]),
    },
    {
      id: 'mineral',
      title: t('Сырьё', 'Commodity'),
      options: [
        ['gold', t('Золото', 'Gold')],
        ['copper', t('Медь', 'Copper')],
      ],
    },
    { id: 'year', title: t('Год', 'Year'), options: dates.map((d) => [d, d]) },
    {
      id: 'client',
      title: t('Заказчик', 'Client'),
      options: clients.map((p) => [p.clientEn, t(p.client, p.clientEn)]),
    },
  ]
  const matches = (key: string, ...values: string[]) => !query.get(key) || values.includes(query.get(key)!)
  const rows = projects.filter(
    (p) =>
      matches('area', projectRegions.find((r) => r.ru === p.location)!.en) &&
      matches('client', p.clientEn) &&
      matches('mineral', p.category) &&
      matches('year', ...years(p)) &&
      matches('work', ...related(p).map((s) => s.href.split('/')[2])),
  )
  function update(key?: string, value?: string) {
    const next = new URLSearchParams(query)
    if (key && value) next.set(key, value)
    else if (key) next.delete(key)
    else fields.forEach((f) => next.delete(f.id))
    window.history.pushState(null, '', path + (next.size ? '?' + next : ''))
  }
  return (
    <>
      <div className="filters">
        {fields.map((f) => (
          <label key={f.id}>
            {f.title}
            <select name={f.id} value={query.get(f.id) ?? ''} onChange={(e) => update(f.id, e.target.value)}>
              <option value="">{t('Все', 'All')}</option>
              {f.options.map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <div className="section-title">
        <p aria-live="polite">
          {t('Найдено проектов', 'Matching projects')} · {rows.length}
        </p>
        <button className="textlink" onClick={() => update()}>
          {t('Сбросить фильтры', 'Clear filters')}
        </button>
      </div>
      {!rows.length && (
        <p className="lead">
          {t('Совпадений нет. Измените один из фильтров.', 'No matches. Try changing a filter.')}
        </p>
      )}
      {rows.map((p, i) => (
        <Link className="project-row" href={projectPath(p)} id={'project-' + p.id} key={p.id}>
          <div className="frame">
            <Image
              src={p.image}
              alt=""
              fill
              sizes="(max-width:640px) 90vw, 230px"
              priority={i < 2}
              className="object-cover"
            />
          </div>
          <div>
            <p className="fine">
              {t(p.location, p.locationEn)} · {p.year}
            </p>
            <h2>{t(p.title, p.titleEn)}</h2>
            <p>{t(p.task, p.taskEn)}</p>
          </div>
          <div>
            {t(p.client, p.clientEn)}
            <p className="fine">{t(p.categoryLabel, p.categoryLabelEn)}</p>
          </div>
          <ArrowUpRight />
        </Link>
      ))}
    </>
  )
}
function Filtered() {
  return <Catalogue query={useSearchParams()} />
}
export function ProjectsContent() {
  const { t } = useLanguage()
  return (
    <section className="shell opening">
      <h1 className="display">{t('Проекты', 'Projects')}</h1>
      <Suspense fallback={<Catalogue query={new URLSearchParams()} />}>
        <Filtered />
      </Suspense>
    </section>
  )
}
