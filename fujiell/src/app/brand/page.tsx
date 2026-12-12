import type { Metadata } from 'next'
import Image from 'next/image'

import { OriginMap } from '@/components/map/origin-map'
import { ButtonLink } from '@/components/ui/button'
import { ArrowIcon, PinIcon } from '@/components/ui/icons'
import { PageHero } from '@/components/ui/page-hero'
import { BRANDS } from '@/content/brands'
import { Phrase } from '@/components/ui/phrase'

export const metadata: Metadata = {
  title: '取扱ブランド',
  description:
    'フジエールが取り扱うブランド牛のご紹介。宮崎牛（宮崎県）・オリーブ牛（香川県）・清麻呂（岡山県）・はこだて大沼牛（北海道）。',
  alternates: { canonical: '/brand/' },
}

export default function BrandPage() {
  return (
    <>
      <PageHero
        en="Brand"
        title="取扱ブランド"
        crumbs={[{ href: '/brand/', label: '取扱ブランド' }]}
        lead={
          <>
            <p>
              フジエールは、豊かな自然環境が生み出す牛肉の真髄を追求しています。自然が育んだお肉は、その純粋な風味を最大限に引き立て、特有の甘みととろけるような食感を提供します。
            </p>
            <p className="mt-3 font-maru text-lg font-bold text-ink">
              我々フジエールは、厳選した最高級の牛肉をお客様のもとへ。
            </p>
          </>
        }
      />

      {/* 産地マップとブランドの目次 */}
      <section aria-labelledby="origin-title" className="origin container-x py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <OriginMap className="mx-auto w-full max-w-[36rem]" />
          <div>
            <h2 id="origin-title" className="text-2xl md:text-3xl">
              4つの産地から、福山へ。
            </h2>
            <p className="mt-4 text-ink-2">
              北は北海道から、南は宮崎まで。ブランドを選ぶと、くわしい紹介へ移動します。
            </p>
            <ul className="mt-8 grid gap-3">
              {BRANDS.map((b, i) => (
                <li key={b.id}>
                  <a
                    href={`#${b.id}`}
                    data-origin-card={b.place}
                    className="group flex items-center gap-4 rounded-2xl bg-paper p-3 pr-5 ring-1 ring-line transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-26px_rgb(43_32_27/0.5)] hover:ring-ink/25"
                  >
                    <span
                      className="grid size-14 shrink-0 place-items-center overflow-clip rounded-xl p-1.5"
                      style={{ backgroundColor: b.tone }}
                    >
                      <Image
                        src={b.logo}
                        alt=""
                        sizes="56px"
                        className="h-auto max-h-full w-auto"
                      />
                    </span>
                    <span className="flex-1">
                      <span className="block font-display text-xs tracking-[0.12em] text-ink-3">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="block font-maru text-lg font-bold">{b.name}</span>
                    </span>
                    <span className="flex items-center gap-1 text-sm text-ink-2">
                      <PinIcon className="size-4 text-pink-deep" />
                      {b.origin}
                    </span>
                    <ArrowIcon className="size-4 rotate-90 text-ink-3 transition group-hover:translate-y-0.5 group-hover:text-blue" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ブランドごとの紹介 */}
      <div className="container-x space-y-20 pb-24 md:space-y-32 md:pb-36">
        {BRANDS.map((b, i) => {
          const flip = i % 2 === 1
          return (
            <section
              key={b.id}
              id={b.id}
              aria-labelledby={`${b.id}-title`}
              className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-20"
            >
              <div className={`relative ${flip ? 'lg:order-2' : ''}`} data-reveal="scale">
                <div className="relative aspect-[4/3] overflow-clip rounded-[2rem] bg-cream-2">
                  <Image
                    src={b.cover}
                    alt={b.coverAlt}
                    fill
                    sizes="(min-width: 1024px) 45vw, 92vw"
                    className="object-cover"
                  />
                </div>
                <div
                  className={`absolute -bottom-6 grid size-28 place-items-center rounded-full p-4 shadow-[0_20px_40px_-20px_rgb(43_32_27/0.6)] ring-4 ring-cream md:size-36 md:p-5 ${
                    flip ? '-left-2 md:-left-6' : '-right-2 md:-right-6'
                  }`}
                  style={{ backgroundColor: b.tone }}
                >
                  <Image
                    src={b.logo}
                    alt={b.logoAlt}
                    sizes="144px"
                    className="h-auto max-h-full w-auto"
                  />
                </div>
              </div>

              <div className={flip ? 'lg:order-1' : ''}>
                <p aria-hidden="true" className="flex items-baseline gap-3">
                  <span className="font-display text-5xl leading-none text-pink-deep italic">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-sm tracking-[0.14em] text-ink-3 uppercase">
                    {b.en}
                  </span>
                </p>
                <h2 id={`${b.id}-title`} className="mt-4 text-[clamp(2rem,4vw,3rem)] leading-tight">
                  {b.name}
                </h2>
                <p className="mt-1 text-sm tracking-[0.1em] text-ink-2">{b.kana}</p>
                <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-paper px-4 py-1.5 text-sm font-bold ring-1 ring-line">
                  <PinIcon className="size-4 text-pink-deep" />
                  {b.origin}
                  <ArrowIcon className="size-3.5 text-ink-3" />
                  <span className="text-blue">福山</span>
                </p>
                <p className="mt-6 font-maru text-lg leading-relaxed font-bold">
                  <Phrase>{b.catch}</Phrase>
                </p>
                <div className="mt-4 space-y-3 text-ink-2">
                  {b.story.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
                {b.gallery.length > 0 ? (
                  <ul className="mt-8 grid grid-cols-2 gap-3">
                    {b.gallery.map((g) => (
                      <li
                        key={g.alt}
                        className="relative aspect-[4/3] overflow-clip rounded-2xl bg-paper ring-1 ring-line"
                      >
                        <Image
                          src={g.src}
                          alt={g.alt}
                          fill
                          sizes="(min-width: 1024px) 22vw, 45vw"
                          className={g.contain ? 'object-contain p-3' : 'object-cover'}
                        />
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </section>
          )
        })}
      </div>

      <section aria-labelledby="brand-contact" className="container-x pb-24 md:pb-32">
        <div className="grain flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-pink-soft p-8 md:flex-row md:items-center md:p-12">
          <div>
            <h2 id="brand-contact" className="text-2xl">
              ブランド牛のお取引について
            </h2>
            <p className="mt-2 text-ink-2">
              取扱商品や数量、規格などのご相談は、お電話またはフォームからお気軽にどうぞ。
            </p>
          </div>
          <ButtonLink href="/contact/">お問い合わせ</ButtonLink>
        </div>
      </section>
    </>
  )
}
