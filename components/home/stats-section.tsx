'use client'
import { projects, projectRegions } from '@/lib/projects'
import { useLanguage } from '@/components/language-provider'
export function StatsSection() {
  const { t } = useLanguage()
  return (
    <dl className="shell scale-strip">
      {[
        ['2008', 'Год основания', 'Founded'],
        ['200+', 'Сотрудников', 'Employees'],
        [String(projects.length), 'Проектов в портфолио', 'Published projects'],
        [String(projectRegions.length), 'Территорий работ', 'Project areas'],
      ].map(([value, ru, en]) => (
        <div key={en}>
          <dt>{t(ru, en)}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
