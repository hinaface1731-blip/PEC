'use client'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from 'lucide-react'
import { services } from '@/lib/services'
import { withoutLanguage } from '@/lib/site-language'
import Link from './localized-link'
import { Logo } from './logo'
import { useTheme } from './theme-provider'
import { useLanguage } from './language-provider'

const links = [
  ['/projects', 'Проекты', 'Projects'],
  ['/equipment', 'Техника', 'Equipment'],
  ['/career', 'Карьера', 'Careers'],
  ['/investors', 'Инвесторам', 'Investors'],
  ['/contacts', 'Контакты', 'Contacts'],
]

export function Header() {
  const { t, language, setLanguage } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const path = withoutLanguage(usePathname())
  const [mobile, setMobile] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const bar = useRef<HTMLElement>(null)
  const burger = useRef<HTMLButtonElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  function close() {
    setMobile(false)
    setExpanded(false)
  }
  useEffect(() => {
    function dismiss(e: Event) {
      if (!bar.current?.contains(e.target as Node)) close()
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [])
  const active = (href: string) =>
    path === href ? 'page' : path.startsWith(href + '/') ? 'location' : undefined
  return (
    <header
      className="mast"
      ref={bar}
      onClick={(e) => {
        if ((e.target as Element).closest('a')) close()
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          if (expanded) {
            setExpanded(false)
            trigger.current?.focus()
          } else if (mobile) {
            close()
            burger.current?.focus()
          }
        }
      }}
    >
      <a className="skip" href="#content">
        {t('К содержанию', 'Skip to content')}
      </a>
      <div className="shell bar">
        <Link className="brand" href="/">
          <Logo priority alt={t('Полярная Экспедиционная Компания', 'Polar Expedition Company')} />
        </Link>
        <button
          ref={burger}
          type="button"
          className="burger tool"
          aria-label={t('Меню', 'Menu')}
          aria-controls="navigation"
          aria-expanded={mobile}
          onClick={() => (mobile ? close() : setMobile(true))}
        >
          {mobile ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label={t('Главное меню', 'Main menu')} data-open={mobile}>
          <Link href="/about" aria-current={active('/about')}>
            {t('О компании', 'About')}
          </Link>
          <div className="svc-nav">
            <button
              ref={trigger}
              aria-expanded={expanded}
              aria-current={active('/services')}
              aria-controls="directions"
              onClick={() => setExpanded(!expanded)}
            >
              {t('Услуги', 'Services')} <ChevronDown size={15} />
            </button>
            <div id="directions" className="mega" hidden={!expanded}>
              <Link href="/services" className="textlink">
                {t('Все услуги', 'All services')} ↗
              </Link>
              {services.map((s) => (
                <Link key={s.href} href={s.href}>
                  <b>{t(s.titleRu, s.titleEn)}</b>
                  <small>{t(s.descRu, s.descEn)}</small>
                </Link>
              ))}
            </div>
          </div>
          {links.map(([href, ru, en]) => (
            <Link key={href} href={href} aria-current={active(href)}>
              {t(ru, en)}
            </Link>
          ))}
          <Link className="action mobile-cta" href="/contacts#brief">
            {t('Обсудить проект', 'Discuss a project')} ↗
          </Link>
        </nav>
        <div className="tools">
          <button
            className="tool"
            aria-label={t('EN · English', 'RU · Русский')}
            onClick={() => setLanguage(language === 'ru' ? 'en' : 'ru')}
          >
            {t('EN', 'RU')}
          </button>
          <button
            className="tool"
            aria-label={t('Тёмная тема', 'Dark theme')}
            aria-pressed={theme === 'dark'}
            onClick={toggleTheme}
          >
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={18} />}
          </button>
          <Link className="action" href="/contacts#brief">
            {t('Обсудить проект', 'Discuss a project')} <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </header>
  )
}
