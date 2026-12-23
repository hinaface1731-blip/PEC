'use client'
import { useLanguage } from '@/components/language-provider'
import Link from '@/components/localized-link'
import Image from 'next/image'
import { projects } from '@/lib/projects'
import { projectPath } from '@/lib/portfolio'
export function ProjectsSection() {
  const { t } = useLanguage()
  return (
    <section className="shell block-space">
      <div className="section-title">
        <h2 className="heading">{t('Избранные проекты', 'Selected projects')}</h2>
        <Link className="textlink" href="/projects">
          {t('Все проекты', 'All projects')} ↗
        </Link>
      </div>
      <div className="features">
        {projects.slice(0, 4).map((p, i) => (
          <Link key={p.id} href={projectPath(p)}>
            <div className="frame">
              <Image
                src={p.image}
                alt=""
                fill
                sizes={i === 0 ? '(min-width:900px) 50vw, 94vw' : '(min-width:900px) 16vw, 30vw'}
                className="object-cover"
              />
            </div>
            <div>
              <p className="fine">
                {t(p.location, p.locationEn)} · {p.year}
              </p>
              <h3>{t(p.title, p.titleEn)} ↗</h3>
              <p>{t(p.task, p.taskEn)}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
