import Image from 'next/image'

interface LogoProps {
  alt: string
  priority?: boolean
  variant?: 'navbar' | 'full'
}

export function Logo({ alt, priority, variant = 'navbar' }: LogoProps) {
  const isFull = variant === 'full'

  return (
    <Image
      src="/images/logo.png"
      unoptimized
      alt={alt}
      width={isFull ? 200 : 175}
      height={isFull ? 80 : 70}
      priority={priority}
      className="h-auto max-w-full object-contain dark:brightness-0 dark:invert"
    />
  )
}
