'use client'
import Image from 'next/image'
import Link from '@/components/localized-link'
import { useLanguage } from '@/components/language-provider'
import { projects, type Project } from '@/lib/projects'
import { projectPath, related } from '@/lib/portfolio'
export function ProjectDetail({ project: p }: { project: Project }) {
  const { language, t } = useLanguage()
  const next = projects[(projects.findIndex((row) => row.id === p.id) + 1) % projects.length]
  const works = language === 'ru' ? p.works : p.worksEn
  return (
    <article className="shell opening case">
      <nav className="fine">
        <Link href="/">{t('Главная', 'Home')}</Link> /{' '}
        <Link href="/projects">{t('Проекты', 'Projects')}</Link>
      </nav>
      <div className="section-title">
        <h1 className="display">{t(p.title, p.titleEn)}</h1>
        <p>
          {p.year}
          {p.status &&
            ' · ' + (p.status === 'completed' ? t('Завершён', 'Completed') : t('В работе', 'In progress'))}
        </p>
      </div>
      <div className="spread">
        <Image
          priority
          src={p.image}
          alt={t(p.title, p.titleEn)}
          width={1400}
          height={940}
          sizes="(min-width:900px) 48vw, 95vw"
          className="h-auto"
        />
        <div>
          <p className="eyebrow">{t(p.location, p.locationEn)}</p>
          <h2>{t('Задача', 'Objective')}</h2>
          <p className="lead">{t(p.task, p.taskEn)}</p>
          <p>
            {t('Заказчик', 'Client')} · {t(p.client, p.clientEn)}
          </p>
          <p>
            {t('Сырьё', 'Commodity')} · {t(p.categoryLabel, p.categoryLabelEn)}
          </p>
        </div>
      </div>
      <div className="spread block-space">
        <section>
          <h2>{t('Программа работ', 'Scope of work')}</h2>
          <ul>
            {works.map((w, i) => (
              <li key={i}>{w}</li>
            ))}
          </ul>
        </section>
        <div>
          {p.result && p.resultEn && (
            <section>
              <h2>{t('Результаты', 'Findings')}</h2>
              <p className="lead">{t(p.result, p.resultEn)}</p>
            </section>
          )}
          <div className="index-links">
            {related(p).map((s) => (
              <Link key={s.href} href={s.href}>
                {t(s.titleRu, s.titleEn)} ↗
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="section-title">
        <Link className="action" href="/contacts#brief">
          {t('Обсудить проект', 'Discuss a project')} ↗
        </Link>
        <Link className="textlink" href={projectPath(next)}>
          {t('Следующий проект', 'Next project')} · {t(next.title, next.titleEn)} →
        </Link>
      </div>
    </article>
  )
}
