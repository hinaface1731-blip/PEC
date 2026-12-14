'use client'

import Image from 'next/image'
import { useLanguage } from './language-provider'

interface LogoProps {
  alt: string
  priority?: boolean
  variant?: 'navbar' | 'full'
}

export function Logo({ alt, priority, variant = 'navbar' }: LogoProps) {
  const { language, t } = useLanguage()
  const isFull = variant === 'full'
  const isRussian = language === 'ru'
  const iconSize = isFull ? 48 : 40
  const nameSize = isFull ? 'text-[26px]' : isRussian ? 'text-[16px] min-[360px]:text-[21px] min-[400px]:text-[24px]' : 'text-[21px] min-[360px]:text-[25px] min-[400px]:text-[28px]'
  const subtitleSize = isFull ? 'text-[10px]' : 'hidden min-[360px]:block text-[8px] min-[400px]:text-[9px]'

  return (
    <span role="img" aria-label={alt} className="inline-flex max-w-full items-center gap-2.5">
      <Image
        src="/icon-192.png"
        alt=""
        width={iconSize}
        height={iconSize}
        priority={priority}
        className={isFull ? "shrink-0" : "size-8 shrink-0 min-[400px]:size-10"}
      />
      <span className={`flex min-w-0 flex-col ${isFull ? 'gap-1.5' : 'gap-1'}`}>
        <span className={`${nameSize} ${isRussian ? 'tracking-[0.1em]' : 'tracking-[0.14em]'} whitespace-nowrap leading-none font-medium text-[var(--text)]`}>
          {t('ПОЛЯРНАЯ', 'POLAR')}
        </span>
        <span className={`${subtitleSize} ${isRussian ? 'tracking-[0.04em]' : 'whitespace-nowrap tracking-[0.08em]'} leading-none font-medium text-[var(--muted)]`}>
          {t('ЭКСПЕДИЦИОННАЯ КОМПАНИЯ', 'EXPEDITION COMPANY')}
        </span>
      </span>
    </span>
  )
}
