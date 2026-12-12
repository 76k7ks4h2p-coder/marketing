import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'

import { ArrowIcon, ExternalIcon } from './icons'

type Variant = 'primary' | 'ink' | 'outline' | 'light' | 'outline-light'

const VARIANTS: Record<Variant, string> = {
  primary:
    'bg-blue text-white shadow-[0_12px_30px_-14px_rgb(0_94_194/0.9)] hover:bg-blue-deep hover:shadow-[0_16px_36px_-14px_rgb(0_94_194/0.9)]',
  ink: 'bg-ink text-cream hover:bg-night-3',
  outline:
    'border border-ink/20 bg-paper/70 text-ink backdrop-blur hover:border-ink/60 hover:bg-paper',
  light: 'bg-cream text-ink hover:bg-white',
  'outline-light': 'border border-cream/35 text-cream hover:border-cream/70 hover:bg-cream/10',
}

const BASE =
  'group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-6 py-3 text-[0.95rem] font-bold tracking-[0.08em] transition duration-300 ease-out-expo hover:-translate-y-0.5 active:translate-y-0 md:min-h-14 md:px-7'

type Common = {
  children: ReactNode
  variant?: Variant
  className?: string
  /** 右端の矢印（既定：表示） */
  arrow?: boolean
}

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  className = '',
  arrow = true,
  ...rest
}: Common & Omit<ComponentProps<typeof Link>, 'className' | 'children'>) {
  return (
    <Link
      href={href}
      data-magnetic=""
      className={`${BASE} ${VARIANTS[variant]} ${className}`}
      {...rest}
    >
      {children}
      {arrow ? (
        <ArrowIcon className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
      ) : null}
    </Link>
  )
}

/** サイト外へのリンク（新しいタブで開く） */
export function ExternalButton({
  href,
  children,
  variant = 'outline',
  className = '',
}: Common & { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-magnetic=""
      className={`${BASE} ${VARIANTS[variant]} ${className}`}
    >
      {children}
      <ExternalIcon className="size-4 shrink-0" />
      <span className="sr-only">（新しいタブで開きます）</span>
    </a>
  )
}
