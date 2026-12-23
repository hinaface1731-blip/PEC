'use client'

import { Snowflake } from 'lucide-react'
import { useLanguage } from './language-provider'

export function Logo() {
  const { t } = useLanguage()

  return (
    <>
      <Snowflake aria-hidden="true" className="w-8 h-8 text-[var(--accent)]" />
      <span className="font-[family-name:var(--font-heading)] font-semibold text-xl tracking-tight">
        {t('ПЭК', 'PEC')}
      </span>
    </>
  )
}
