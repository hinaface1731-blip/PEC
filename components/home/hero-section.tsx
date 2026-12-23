'use client'
import { useRef, useState, useEffect } from 'react'
import Image from 'next/image'
import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import Link from '@/components/localized-link'
export function HeroSection() {
  const { t } = useLanguage()
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const node = ref.current!
    const media = matchMedia('(prefers-reduced-motion: reduce), (max-width: 700px)')
    const sync = () => {
      if (media.matches) node.pause()
      else void node.play().catch(() => {})
    }
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])
  return (
    <section className="expedition">
      <Image
        alt=""
        src="/editorial/poster.webp"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="object-cover"
      />
      <video
        aria-hidden="true"
        muted
        playsInline
        loop
        preload="none"
        ref={ref}
        data-ready={ready}
        onPlaying={() => {
          setPlaying(true)
          setReady(true)
        }}
        onPause={() => setPlaying(false)}
        onError={() => setReady(false)}
      >
        <source src="/videos/hero.webm" type="video/webm" />
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>
      <div className="shell hero-body">
        <h1>
          {t('Полярная', 'Polar')}
          <br />
          {t('Экспедиционная', 'Expedition')}
          <br />
          {t('Компания', 'Company')}
        </h1>
        <p>
          {t(
            'Геологоразведка полного цикла в Арктике, Сибири и на Дальнем Востоке',
            'Full-cycle mineral exploration in the Arctic, Siberia and the Russian Far East',
          )}
        </p>
        <div className="actions">
          <Link href="/projects" className="action">
            {t('Наши проекты', 'Our projects')} <ArrowUpRight size={21} />
          </Link>
          <Link href="/contacts#brief" className="action outline-action">
            {t('Обсудить проект', 'Discuss a project')}
          </Link>
        </div>
      </div>
      <div className="shell hero-controls">
        <a href="#services">
          <ArrowDown size={18} />
          {t('Направления работ', 'Our services')}
        </a>
        <button
          aria-label={playing ? t('Приостановить видео', 'Pause video') : t('Смотреть видео', 'Play video')}
          onClick={() => {
            const node = ref.current!
            if (node.paused) void node.play().catch(() => {})
            else node.pause()
          }}
        >
          {playing ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
        </button>
      </div>
    </section>
  )
}
