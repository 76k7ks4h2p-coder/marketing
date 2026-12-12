import Image, { type StaticImageData } from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'

import { SITE_URL } from '@/content/site'

import { ChevronIcon } from './icons'
import { Phrase } from './phrase'

export type Crumb = { href: string; label: string }

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ href: '/', label: 'トップ' }, ...items]
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: `${SITE_URL}${c.href}`,
    })),
  }
  return (
    <nav aria-label="パンくずリスト">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs tracking-[0.08em] text-ink-2">
        {all.map((c, i) => {
          const last = i === all.length - 1
          return (
            <li key={c.href} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className="font-medium text-ink">
                  {c.label}
                </span>
              ) : (
                <>
                  <Link
                    href={c.href}
                    className="rounded underline-offset-4 hover:text-ink hover:underline"
                  >
                    {c.label}
                  </Link>
                  <ChevronIcon className="size-3 text-ink-3" />
                </>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

type Props = {
  /** 大きく表示する英字（装飾） */
  en: string
  title: string
  lead?: ReactNode
  crumbs: Crumb[]
  image?: StaticImageData
  imageAlt?: string
  /** 画像の表示位置（object-position） */
  imagePosition?: string
  children?: ReactNode
}

/** 下層ページ共通のヒーロー */
export function PageHero({
  en,
  title,
  lead,
  crumbs,
  image,
  imageAlt = '',
  imagePosition = 'center',
  children,
}: Props) {
  return (
    <section className="relative overflow-clip bg-marble pt-28 pb-14 md:pt-36 md:pb-20">
      <div className="relative container-x">
        <Breadcrumbs items={crumbs} />
        <p
          aria-hidden="true"
          className="intro-rise mt-8 -ml-1 font-display text-[clamp(3.6rem,11.5vw,10rem)] leading-[0.86] tracking-[-0.035em] text-ink italic md:mt-10"
          style={{ fontVariationSettings: "'SOFT' 100, 'WONK' 1" }}
        >
          {/* 斜体のはみ出しが切れないよう、少し内側に余白を持たせて模様を切り抜く */}
          <span className="text-wagyu -mx-[0.08em] px-[0.08em] pb-[0.06em]">{en}</span>
        </p>
        <h1
          className="intro-rise palt mt-5 flex items-center gap-3 text-[clamp(1.5rem,3vw,2.4rem)]"
          style={{ '--d': 120 } as React.CSSProperties}
        >
          <span className="marble-dot size-4" aria-hidden="true" />
          <Phrase>{title}</Phrase>
        </h1>
        {lead ? (
          <div
            className="intro-rise mt-6 max-w-3xl text-[0.98rem] text-ink-2 md:text-[1.08rem]"
            style={{ '--d': 220 } as React.CSSProperties}
          >
            {lead}
          </div>
        ) : null}
        {children}
      </div>
      {image ? (
        <div className="container-x mt-12 md:mt-16">
          <div
            className="intro-rise relative aspect-[4/3] overflow-clip rounded-[1.75rem] bg-cream-2 sm:aspect-[16/9] lg:aspect-[21/9] lg:rounded-[2.25rem]"
            style={{ '--d': 300 } as React.CSSProperties}
          >
            <Image
              src={image}
              alt={imageAlt}
              fill
              preload
              data-parallax=""
              sizes="(min-width: 1320px) 1224px, 92vw"
              className="object-cover"
              style={{ objectPosition: imagePosition }}
              placeholder="blur"
            />
          </div>
        </div>
      ) : null}
    </section>
  )
}
