import { notFound } from 'next/navigation'
import { bySlug, projectPath } from './portfolio'
import { localizedPath, type Language } from './site-language'
import { PageLayout } from '@/components/page-layout'
import { ProjectDetail } from '@/components/projects/project-detail'
export type Params = { params: Promise<{ slug: string }> }
export function projectParams() {
  return Array.from(bySlug.keys(), (slug) => ({ slug }))
}
export async function projectMeta({ params }: Params, lang: Language) {
  const p = bySlug.get((await params).slug)
  if (!p) notFound()
  const ru = projectPath(p),
    en = localizedPath(ru, 'en'),
    canonical = lang === 'ru' ? ru : en
  const title = lang === 'ru' ? p.title + ' — Проекты ПЭК' : p.titleEn + ' — PEC projects'
  const description =
    lang === 'ru'
      ? p.location + ' · ' + p.year + '. ' + p.task
      : p.locationEn + ' · ' + p.year + '. ' + p.taskEn
  return {
    title: { absolute: title },
    description,
    alternates: { canonical, languages: { ru, en, 'x-default': ru } },
    openGraph: {
      title,
      description,
      url: canonical,
      images: [{ url: p.image, alt: title }],
      locale: lang === 'ru' ? 'ru_RU' : 'en_GB',
    },
    twitter: { card: 'summary_large_image' as const, title, description, images: [p.image] },
  }
}
export async function ProjectPage({ params }: Params) {
  const p = bySlug.get((await params).slug)
  if (!p) notFound()
  return (
    <PageLayout>
      <ProjectDetail project={p} />
    </PageLayout>
  )
}
