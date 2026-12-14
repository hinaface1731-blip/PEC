'use client'

import { useState, useRef, useEffect } from 'react'
import Link from '@/components/localized-link'
import { usePathname } from 'next/navigation'
import { Logo } from './logo'
import { useTheme } from './theme-provider'
import { useLanguage } from './language-provider'
import { withoutLanguage } from '@/lib/site-language'
import { Sun, Moon, Menu, X, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const services = [
  { href: '/services/geological', ru: 'Геологические работы', en: 'Geological Services' },
  { href: '/services/geophysics', ru: 'Геофизические работы', en: 'Geophysical Services' },
  { href: '/services/drilling', ru: 'Буровые работы', en: 'Drilling Services' },
  { href: '/services/mining', ru: 'Горные работы', en: 'Mining Services' },
  { href: '/services/survey', ru: 'Маркшейдерские работы', en: 'Mine Surveying' },
  { href: '/services/logistics', ru: 'Логистика и снабжение', en: 'Logistics & Supply' },
  { href: '/services/lab', ru: 'Лабораторные исследования', en: 'Laboratory Testing' },
  { href: '/services/consulting', ru: 'Проектирование и консалтинг', en: 'Exploration Design & Consulting' },
  { href: '/services/ecology', ru: 'Экология и рекультивация', en: 'Environmental Services & Reclamation' },
]

const navItems = [

  { href: '/projects', ru: 'Проекты', en: 'Projects' },
  { href: '/equipment', ru: 'Техника', en: 'Equipment' },
  { href: '/contacts', ru: 'Карьера', en: 'Career' },
  { href: '/investors', ru: 'Инвесторам', en: 'Investors' },
  
]

export function Header() {
  const currentPath = usePathname()
  const pathname = withoutLanguage(currentPath)
  const { theme, toggleTheme } = useTheme()
  const { language, setLanguage, t } = useLanguage()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // ✅ Проверка активного пункта
  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === href
    }
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  // ✅ Проверка для дропдауна услуг
  const isServicesActive = () => {
    return pathname.startsWith('/services')
  }

  // Закрытие мобильного меню при клике вне
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      // Клик по кнопке-бургеру обрабатывает её собственный onClick
      if (target.closest('[data-mobile-menu-toggle]')) return
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(target)) {
        setMobileMenuOpen(false)
        setMobileServicesOpen(false)
      }
    }

    if (mobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.body.style.overflow = 'unset'
    }
  }, [mobileMenuOpen])

  // Закрытие при смене роута
  useEffect(() => {
    setMobileMenuOpen(false)
    setMobileServicesOpen(false)
    setServicesOpen(false)
  }, [currentPath])

  // Закрытие меню по Escape
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesOpen(false)
        setMobileMenuOpen(false)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setServicesOpen(true)
  }

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setServicesOpen(false), 150)
  }

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  return (
    <header className="sticky top-0 z-50 h-[78px] border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-full max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-3">
        {/* Logo */}
        <Link href="/" className="flex min-w-0 justify-self-start items-center gap-2">
          <Logo alt={t('Полярная Экспедиционная Компания', 'Polar Expedition Company')} priority />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center justify-center xl:gap-1">
          {/* О компании */}
          <Link
            href="/about"
            className={`px-1.5 min-[1120px]:px-3 xl:px-4 py-2 rounded-lg transition-all duration-200 ${
              isActive('/about')
                ? 'text-accent-foreground bg-[var(--accent-glow)] font-medium'
                : 'text-[var(--text)] hover:text-accent-foreground hover:bg-[var(--bg3)]'
            }`}
          >
            {t('О компании', 'About')}
          </Link>

          {/* Услуги Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setServicesOpen(false)
            }}
          >
            <button
              type="button"
              // Мышью меню открывается по наведению, поэтому клик только открывает его;
              // с клавиатуры (detail === 0) кнопка работает как переключатель
              onClick={(e) => setServicesOpen((open) => (e.detail === 0 ? !open : true))}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={`flex items-center gap-1 px-1.5 min-[1120px]:px-3 xl:px-4 py-2 rounded-lg transition-all duration-200 ${
                isServicesActive()
                  ? 'text-accent-foreground bg-[var(--accent-glow)] font-medium'
                  : 'text-[var(--text)] hover:text-accent-foreground hover:bg-[var(--bg3)]'
              }`}
            >
              {t('Услуги', 'Services')}
              <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
            {servicesOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full left-0 mt-2 min-w-[280px] bg-[var(--bg2)]/95 backdrop-blur-xl border border-[var(--border)] rounded-2xl shadow-xl overflow-hidden z-50"
              >
                <div className="py-2">
                  {services.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      className={`block px-5 py-3 transition-all hover:translate-x-1 ${
                        isActive(service.href)
                          ? 'text-accent-foreground bg-[var(--accent-glow)]'
                          : 'text-[var(--text)] hover:text-accent-foreground hover:bg-[var(--bg3)]'
                      }`}
                    >
                      {t(service.ru, service.en)}
                    </Link>
                  ))}
                  <Link
                    href="/services"
                    className="block px-5 py-3 mt-1 border-t border-[var(--border)] font-semibold text-accent-foreground hover:bg-[var(--bg3)] transition-all"
                  >
                    {t('Все услуги →', 'All Services →')}
                  </Link>
                </div>
              </motion.div>
            )}
            </AnimatePresence>
          </div>

          {/* Остальные пункты */}
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-1.5 min-[1120px]:px-3 xl:px-4 py-2 rounded-lg transition-all duration-200 ${
                isActive(item.href)
                  ? 'text-accent-foreground bg-[var(--accent-glow)] font-medium'
                  : 'text-[var(--text)] hover:text-accent-foreground hover:bg-[var(--bg3)]'
              }`}
            >
              {t(item.ru, item.en)}
            </Link>
          ))}
        </div>

        {/* Right side controls */}
        <div className="flex shrink-0 justify-self-end items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => setLanguage(language === 'ru' ? 'en' : 'ru')}
            aria-label={t('Переключить на английский', 'Switch to Russian')}
            className="px-3 py-2 text-sm font-medium text-[var(--muted)] hover:text-[var(--text)] transition-colors rounded-lg hover:bg-[var(--bg3)]"
          >
            {language === 'ru' ? 'EN' : 'RU'}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t('Светлая тема', 'Light theme') : t('Тёмная тема', 'Dark theme')}
            className="p-2 text-[var(--muted)] hover:text-[var(--text)] transition-colors rounded-lg hover:bg-[var(--bg3)]"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-mobile-menu-toggle
            aria-label={mobileMenuOpen ? t('Закрыть меню', 'Close menu') : t('Открыть меню', 'Open menu')}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2 text-[var(--muted)] hover:text-[var(--text)] transition-colors rounded-lg hover:bg-[var(--bg3)]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            ref={mobileMenuRef}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden absolute top-[78px] left-0 right-0 bg-[var(--bg)] border-b border-[var(--border)] overflow-hidden z-50"
          >
            <div className="px-6 py-4 space-y-2 max-h-[calc(100vh-78px)] overflow-y-auto">
              {/* О компании */}
              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-lg transition-all ${
                  isActive('/about')
                    ? 'text-accent-foreground bg-[var(--accent-glow)] font-medium'
                    : 'text-[var(--text)] hover:bg-[var(--bg3)]'
                }`}
              >
                {t('О компании', 'About')}
              </Link>

              {/* Услуги Dropdown в мобильном меню */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  aria-expanded={mobileServicesOpen}
                  className={`flex items-center justify-between w-full px-4 py-3 rounded-lg transition-all ${
                    isServicesActive()
                      ? 'text-accent-foreground bg-[var(--accent-glow)] font-medium'
                      : 'text-[var(--text)] hover:bg-[var(--bg3)]'
                  }`}
                >
                  {t('Услуги', 'Services')}
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pl-4 overflow-hidden"
                    >
                      <div className="space-y-1 py-2">
                        {services.map((service) => (
                          <Link
                            key={service.href}
                            href={service.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`block px-4 py-2 rounded-lg transition-all ${
                              isActive(service.href)
                                ? 'text-accent-foreground bg-[var(--accent-glow)]'
                                : 'text-[var(--muted)] hover:text-accent-foreground'
                            }`}
                          >
                            {t(service.ru, service.en)}
                          </Link>
                        ))}
                        <Link
                          href="/services"
                          onClick={() => setMobileMenuOpen(false)}
                          className="block px-4 py-2 font-semibold text-accent-foreground"
                        >
                          {t('Все услуги →', 'All Services →')}
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Остальные пункты */}
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-lg transition-all ${
                    isActive(item.href)
                      ? 'text-accent-foreground bg-[var(--accent-glow)] font-medium'
                      : 'text-[var(--text)] hover:bg-[var(--bg3)]'
                  }`}
                >
                  {t(item.ru, item.en)}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
