'use client'

import Image from 'next/image'
import { useLanguage } from './language-provider'

export function Logo() {
  const { t } = useLanguage()

  return (
    <Image
      src="/images/logo.png"
      alt={t('Полярная Экспедиционная Компания', 'Polar Expedition Company')}
      width={175}
      height={70}
      className="h-auto max-w-full object-contain dark:brightness-0 dark:invert"
    />
  )
}
