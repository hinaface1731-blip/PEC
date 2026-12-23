import type { ReactNode } from 'react'
export function FadeIn({
  children,
  className,
}: {
  children: ReactNode
  className?: string
  delay?: number
  direction?: string
  threshold?: number
}) {
  return <div className={className}>{children}</div>
}
