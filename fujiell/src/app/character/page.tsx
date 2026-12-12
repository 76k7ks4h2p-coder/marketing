import type { Metadata } from 'next'
import Image, { type StaticImageData } from 'next/image'

import back from '@/assets/mascot/back.png'
import diagBackLeft from '@/assets/mascot/diag-back-left.png'
import diagBackRight from '@/assets/mascot/diag-back-right.png'
import diagFrontLeft from '@/assets/mascot/diag-front-left.png'
import diagFrontRight from '@/assets/mascot/diag-front-right.png'
import front from '@/assets/mascot/front.png'
import sideLeft from '@/assets/mascot/side-left.png'
import sideRight from '@/assets/mascot/side-right.png'
import { CharacterExplorer } from '@/components/character/character-explorer'
import { Breadcrumbs } from '@/components/ui/page-hero'
import { SectionHeading } from '@/components/ui/section-heading'
import { COMPANY, MASCOT } from '@/content/site'

export const metadata: Metadata = {
  title: `公式マスコット「${MASCOT.name}」`,
  description: `${COMPANY.name}の公式マスコット「${MASCOT.name}」。霜降りもようのふわふわボディと、胸の「1946」バッジがトレードマーク。360°ぐるっと回して見られます。`,
  alternates: { canonical: '/character/' },
}

/* 公式イラストの 8 方向（名称は設定画の表記どおり） */
const VIEWS: { src: StaticImageData; label: string }[] = [
  { src: front, label: '正面' },
  { src: diagFrontRight, label: '右斜め前' },
  { src: sideRight, label: '右側面' },
  { src: diagBackRight, label: '右斜め後ろ' },
  { src: back, label: '背面' },
  { src: diagBackLeft, label: '左斜め後ろ' },
  { src: sideLeft, label: '左側面' },
  { src: diagFrontLeft, label: '左斜め前' },
]

const PROFILE = [
  { label: 'なまえ', value: `${MASCOT.name}（${MASCOT.romaji}）` },
  { label: 'モチーフ', value: '牛（霜降りもよう）' },
  { label: 'トレードマーク', value: '胸の「フジ・エール 1946」バッジ、ぽんぽんしっぽ' },
  { label: 'おしごと', value: `${COMPANY.name} 公式マスコット` },
]

export default function CharacterPage() {
  return (
    <>
      <section
        aria-labelledby="character-title"
        className="relative overflow-clip bg-marble pt-28 pb-20 md:pt-36 md:pb-28"
      >
        <div className="container-x">
          <Breadcrumbs items={[{ href: '/character/', label: 'キャラクター' }]} />
          <div className="mt-8 grid gap-6 md:mt-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p
                aria-hidden="true"
                className="intro-rise font-display text-[clamp(3.6rem,11vw,9rem)] leading-[0.86] tracking-[-0.035em] italic"
                style={{ fontVariationSettings: "'SOFT' 100, 'WONK' 1" }}
              >
                Hello, {MASCOT.romaji.charAt(0)}
                {MASCOT.romaji.slice(1).toLowerCase()}!
              </p>
              <h1
                id="character-title"
                className="intro-rise mt-5 flex items-center gap-3 text-[clamp(1.5rem,3vw,2.4rem)]"
                style={{ '--d': 120 } as React.CSSProperties}
              >
                <span className="marble-dot size-4" aria-hidden="true" />
                公式マスコット「{MASCOT.name}」
              </h1>
            </div>
            <p
              className="intro-rise max-w-md text-ink-2"
              style={{ '--d': 220 } as React.CSSProperties}
            >
              霜降りもようのふわふわボディに、胸には創業の年「1946」のバッジ。ドラッグやボタンで、ぐるっと
              360° 眺めてみてください。
            </p>
          </div>

          <div className="mt-14 md:mt-20">
            <CharacterExplorer />
          </div>
        </div>
      </section>

      {/* プロフィール */}
      <section aria-labelledby="profile-title" className="container-x py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.32fr_1fr] lg:gap-16">
          <SectionHeading en="Profile" id="profile-title" title="プロフィール" />
          <dl className="grid gap-3 sm:grid-cols-2">
            {PROFILE.map((p) => (
              <div key={p.label} className="rounded-[1.5rem] bg-paper p-6 ring-1 ring-line">
                <dt className="text-xs font-bold tracking-[0.12em] text-pink-deep">{p.label}</dt>
                <dd className="mt-2 font-maru text-lg font-bold">{p.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 公式イラスト（8 方向） */}
      <section aria-labelledby="views-title" className="grain bg-pink-soft py-20 md:py-28">
        <div className="container-x">
          <SectionHeading
            en="Official illustrations"
            id="views-title"
            title="8つの方向から"
            lead={<p>公式設定画の 8 方向です。</p>}
          />
          <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 md:gap-4">
            {VIEWS.map((v) => (
              <li key={v.label} data-reveal>
                <figure className="group flex h-full flex-col items-center rounded-[1.5rem] bg-paper p-4 pb-5 ring-1 ring-line">
                  <div className="relative aspect-[3/4] w-full">
                    <Image
                      src={v.src}
                      alt={`${MASCOT.name}（${v.label}）`}
                      fill
                      sizes="(min-width: 640px) 22vw, 44vw"
                      className="object-contain transition-transform duration-500 ease-spring group-hover:-translate-y-1.5 group-hover:-rotate-2"
                    />
                  </div>
                  <figcaption className="mt-3 text-sm font-bold">{v.label}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
