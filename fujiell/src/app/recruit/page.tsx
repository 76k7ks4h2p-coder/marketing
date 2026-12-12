import type { Metadata } from 'next'
import Image from 'next/image'

import shippingTrucks from '@/assets/facility/shipping-trucks.jpg'
import cutting from '@/assets/photos/cutting.jpg'
import office from '@/assets/photos/office.jpg'
import oliveJacket from '@/assets/photos/olive-jacket.jpg'
import packing from '@/assets/photos/packing.jpg'
import team from '@/assets/photos/team.jpg'
import { ScrollWords } from '@/components/effects/scroll-words'
import { ButtonLink } from '@/components/ui/button'
import { PhoneIcon } from '@/components/ui/icons'
import { PageHero } from '@/components/ui/page-hero'
import { ADDRESS_BREAKS, Phrase } from '@/components/ui/phrase'
import { SectionHeading } from '@/components/ui/section-heading'
import { HISTORY } from '@/content/history'
import { COMPANY } from '@/content/site'

export const metadata: Metadata = {
  title: '採用情報',
  description:
    '株式会社フジエールの採用情報。広島県福山市神辺町の自社工場で、牛肉のカット・包装・出荷などを行っています。募集状況はお気軽にお問い合わせください。',
  alternates: { canonical: '/recruit/' },
}

const WORKS = [
  {
    en: 'Cut & Process',
    title: 'カット・加工',
    body: 'カット室・加工室で、牛肉のブロックを切り分け、用途に合わせて整えます。',
    photo: cutting,
    alt: '牛肉のブロックを切り分けるスタッフ',
  },
  {
    en: 'Pack & Weigh',
    title: '包装・計量',
    body: '真空包装機での包装から、計量・アウトパックまで。品質と鮮度を閉じ込める工程です。',
    photo: packing,
    alt: '真空包装機で牛肉を包装するスタッフ',
  },
  {
    en: 'Shipping',
    title: '出荷',
    body: 'ドックシェルターで外気を遮りながら、出荷室から冷蔵車へ。温度を守って送り出します。',
    photo: shippingTrucks,
    alt: 'ドックシェルターに横付けされた冷蔵車',
  },
  {
    en: 'Office',
    title: '事務所',
    body: '工場と、お取引先・お客様をつなぐ事務所での仕事もあります。',
    photo: office,
    alt: '事務所で働くスタッフ',
  },
]

const HACCP = HISTORY.find((h) => h.title.includes('広島HACCP'))

export default function RecruitPage() {
  return (
    <>
      <PageHero
        en="Recruit"
        title="採用情報"
        crumbs={[{ href: '/recruit/', label: '採用情報' }]}
        lead={
          <p>
            食卓の「おいしい」を、いっしょに。フジエールは、広島県福山市・神辺町の自社工場で牛肉を扱う食肉会社です。
          </p>
        }
        image={oliveJacket}
        imageAlt="「オリーブ牛」のロゴが入ったジャンパーを着たスタッフの後ろ姿"
        imagePosition="center 30%"
      />

      {/* メッセージ */}
      <section aria-labelledby="recruit-message" className="container-x py-20 md:py-32">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[0.32fr_1fr]">
          <div>
            <p
              aria-hidden="true"
              className="flex items-center gap-2.5 font-display text-lg text-pink-deep italic"
            >
              <span className="marble-dot size-3.5" />
              Message
            </p>
            <h2 id="recruit-message" className="mt-3 text-xl">
              私たちの仕事
            </h2>
          </div>
          <div>
            <ScrollWords
              text="お肉は、だれかの“ごはん”になる。その手前で、安全でおいしいお肉を、ていねいに届けるのが私たちの仕事です。"
              className="palt font-maru text-[clamp(1.6rem,3.6vw,2.9rem)] leading-[1.5] font-bold"
            />
            <p className="mt-10 max-w-2xl text-ink-2" data-reveal>
              温度と衛生を管理した工場で、カットから包装、出荷まで。一つひとつの工程を、チームで分担しながら進めています。
            </p>
          </div>
        </div>
      </section>

      {/* 仕事紹介 */}
      <section aria-labelledby="works-title" className="grain bg-cream-2 py-20 md:py-28">
        <div className="container-x">
          <SectionHeading
            en="Our work"
            id="works-title"
            title="フジエールの仕事"
            lead={<p>工場と事務所で、こんな仕事をしています。</p>}
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WORKS.map((w) => (
              <li
                key={w.title}
                data-reveal
                className="flex flex-col overflow-clip rounded-[1.75rem] bg-paper ring-1 ring-line"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={w.photo}
                    alt={w.alt}
                    fill
                    sizes="(min-width: 1024px) 24vw, (min-width: 640px) 46vw, 92vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <p
                    aria-hidden="true"
                    className="font-display text-xs tracking-[0.14em] text-ink-3 uppercase"
                  >
                    {w.en}
                  </p>
                  <h3 className="mt-1 text-xl">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-2">{w.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 職場のこと */}
      <section aria-labelledby="workplace-title" className="container-x py-20 md:py-32">
        <SectionHeading en="Workplace" id="workplace-title" title="職場のこと" />
        <div className="mt-12 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <figure
            data-reveal="scale"
            className="relative aspect-[16/10] overflow-clip rounded-[2rem] lg:aspect-auto lg:min-h-[26rem]"
          >
            <Image
              src={team}
              alt="本社工場の前に並ぶフジエールのスタッフ"
              fill
              sizes="(min-width: 1024px) 56vw, 92vw"
              placeholder="blur"
              className="object-cover object-[center_40%]"
            />
          </figure>
          <dl className="grid grid-cols-2 gap-3">
            {[
              { label: '従業員数', value: COMPANY.employees },
              { label: '創業', value: `${COMPANY.foundedYear}年` },
              {
                label: '衛生管理',
                value: HACCP ? `${HACCP.year}年 広島HACCP 認証` : '広島HACCP 認証',
              },
              { label: '最寄り駅', value: COMPANY.nearestStation },
              { label: '所在地', value: COMPANY.address, breaks: ADDRESS_BREAKS },
              { label: '営業時間', value: COMPANY.businessHours },
            ].map((f) => (
              <div key={f.label} className="rounded-[1.25rem] bg-paper p-5 ring-1 ring-line">
                <dt className="text-xs font-bold tracking-[0.1em] text-ink-2">{f.label}</dt>
                <dd className="mt-1.5 font-maru leading-snug font-bold">
                  <Phrase extra={'breaks' in f ? f.breaks : undefined}>{f.value}</Phrase>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 募集・応募 */}
      <section aria-labelledby="apply-title" className="container-x pb-24 md:pb-32">
        <div className="on-dark relative overflow-clip rounded-[2rem] bg-night px-7 py-14 text-cream sm:px-10 md:rounded-[2.5rem] md:px-14 md:py-20">
          <div
            aria-hidden="true"
            className="absolute -top-1/3 -right-1/4 size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(243_169_163/0.22),transparent)]"
          />
          <div className="relative max-w-2xl">
            <p aria-hidden="true" className="font-display text-lg text-pink italic">
              Entry
            </p>
            <h2 id="apply-title" className="mt-3 text-[clamp(1.7rem,3.4vw,2.6rem)]">
              募集状況・応募について
            </h2>
            <p className="mt-5 text-cream/75">
              募集している職種や勤務条件は、時期によって異なります。現在の募集状況は、お電話またはお問い合わせフォームからお気軽にお問い合わせください。
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/contact/?type=recruit" variant="light">
                採用について問い合わせる
              </ButtonLink>
              <a
                href={COMPANY.telHref}
                className="inline-flex min-h-12 items-center gap-3 rounded-full border border-cream/35 px-6 font-bold tracking-[0.06em] transition hover:border-cream/70 md:min-h-14 md:px-7"
              >
                <PhoneIcon className="size-4 text-pink" />
                <span className="tnum">{COMPANY.tel}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
