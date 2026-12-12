import type { ReactNode } from 'react'

import { maybePhrase } from '@/components/ui/phrase'

type Props = {
  /** 英字の小見出し（装飾） */
  en: string
  title: ReactNode
  lead?: ReactNode
  id?: string
  align?: 'left' | 'center'
  tone?: 'default' | 'dark'
  as?: 'h1' | 'h2' | 'h3'
  className?: string
}

/** 霜降りの小さな丸 + 英字 + 和文見出し。サイト全体で共通の見出しスタイル */
export function SectionHeading({
  en,
  title,
  lead,
  id,
  align = 'left',
  tone = 'default',
  as: Tag = 'h2',
  className = '',
}: Props) {
  const center = align === 'center'
  const dark = tone === 'dark'
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} ${className}`}>
      <p
        aria-hidden="true"
        className={`flex items-center gap-2.5 font-display text-lg italic ${center ? 'justify-center' : ''} ${
          dark ? 'text-pink' : 'text-pink-deep'
        }`}
      >
        <span className="marble-dot size-3.5" />
        {en}
      </p>
      <Tag
        id={id}
        className={`palt mt-3 text-[clamp(1.75rem,3.4vw,2.85rem)] leading-[1.35] ${dark ? 'text-cream' : 'text-ink'}`}
      >
        {maybePhrase(title)}
      </Tag>
      {lead ? (
        <div
          className={`mt-5 max-w-2xl text-[0.98rem] md:text-[1.05rem] ${center ? 'mx-auto' : ''} ${
            dark ? 'text-cream/75' : 'text-ink-2'
          }`}
        >
          {lead}
        </div>
      ) : null}
    </div>
  )
}
