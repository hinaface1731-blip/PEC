'use client'
import { usePathname } from 'next/navigation'
import { useLanguage } from './language-provider'
import { localizedPath, withoutLanguage } from '@/lib/site-language'
import { services } from '@/lib/services'
import { geophysicsMethods, geophysicsMethodIds } from '@/lib/geophysics-methods'
import { bySlug } from '@/lib/portfolio'
import { siteUrl } from '@/lib/site-metadata'

export function StructuredData() {
  const { t, language } = useLanguage()
  const path = withoutLanguage(usePathname())
  const url = (route: string) => siteUrl + localizedPath(route, language)
  const company = {
    '@type': 'Organization',
    '@id': siteUrl + '/#organization',
    name: t('Полярная Экспедиционная Компания', 'Polar Expedition Company'),
    url: siteUrl,
    logo: siteUrl + '/images/logo.png',
    email: 'info@polar-ec.ru',
    telephone: '+73912051584',
    foundingDate: '2008',
  }
  const graph: object[] = [company]
  const names: Record<string, string> = {
    '/': t('Главная', 'Home'),
    '/about': t('О компании', 'About'),
    '/career': t('Карьера', 'Careers'),
    '/contacts': t('Контакты', 'Contacts'),
    '/services': t('Услуги', 'Services'),
    '/equipment': t('Техника', 'Equipment'),
    '/projects': t('Проекты', 'Projects'),
    '/investors': t('Инвесторам', 'Investors'),
    '/privacy': t('Политика конфиденциальности', 'Privacy policy'),
    '/privacy/consent': t('Согласие', 'Consent'),
  }
  for (const s of services) names[s.href] = t(s.titleRu, s.titleEn)
  for (const id of geophysicsMethodIds)
    names['/services/geophysics/' + id] = t(...geophysicsMethods[id].title)
  const project = bySlug.get(path.split('/')[2])
  if (project) names[path] = t(project.title, project.titleEn)
  if (path.startsWith('/services/'))
    graph.push({ '@type': 'Service', name: names[path], url: url(path), provider: { '@id': company['@id'] } })
  if (path !== '/' && names[path]) {
    const crumbs = [
      '/',
      ...path
        .split('/')
        .slice(1)
        .map((_, i) =>
          path
            .split('/')
            .slice(0, i + 2)
            .join('/'),
        ),
    ]
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((route, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: names[route],
        item: url(route),
      })),
    })
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(
          /</g,
          '\\u003c',
        ),
      }}
    />
  )
}
