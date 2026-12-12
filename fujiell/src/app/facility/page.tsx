import type { Metadata } from 'next'
import Image from 'next/image'

import packing from '@/assets/photos/packing.jpg'
import { HygieneSimulator } from '@/components/facility/hygiene-simulator'
import { ButtonLink } from '@/components/ui/button'
import { ArrowIcon } from '@/components/ui/icons'
import { PageHero } from '@/components/ui/page-hero'
import { SectionHeading } from '@/components/ui/section-heading'
import { FACILITY_AREAS, JOURNEY_STEPS } from '@/content/facility'
import { HISTORY } from '@/content/history'
import { Phrase } from '@/components/ui/phrase'

export const metadata: Metadata = {
  title: '品質・設備',
  description:
    'フジエールの品質管理と設備のご紹介。温度管理、カット室・真空包装機・高温ボイル滅菌処理などの工場設備、靴底消毒・エアーシャワー・アール土間による衛生管理。2017年に広島HACCPの認証を取得しています。',
  alternates: { canonical: '/facility/' },
}

const QUALITY = HISTORY.filter((h) => h.quality)

export default function FacilityPage() {
  return (
    <>
      <PageHero
        en="Facility"
        title="品質・設備"
        crumbs={[{ href: '/facility/', label: '品質・設備' }]}
        lead={
          <p>
            当社の作業場内は衛生面と安全面に配慮し、最新の清浄技術を取り入れた設備を備えています。作業場にはエアシャワーやドックシェルターなどがあり、徹底的な衛生管理を行っています。また、作業員の安全を確保するために、高品質な防護具や安全システムも整備しています。お客様に安心して商品をお届けするために、設備の充実と維持管理に力を注いでいます。
          </p>
        }
        image={packing}
        imageAlt="真空包装機で牛肉を包装するスタッフ"
        imagePosition="center 40%"
      />

      {/* ─── 品質への取り組み ─── */}
      <section aria-labelledby="quality-title" className="container-x py-20 md:py-28">
        <SectionHeading
          en="Quality"
          id="quality-title"
          title="品質への取り組み"
          lead={<p>HACCP に対応した職場環境づくりから、広島HACCPの認証まで。</p>}
        />
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {QUALITY.map((q, i) => (
            <li
              key={`${q.year}-${q.month}`}
              data-reveal
              className={`relative flex flex-col overflow-clip rounded-[1.75rem] p-6 md:p-7 ${
                i === QUALITY.length - 1
                  ? 'on-dark bg-blue text-white'
                  : 'bg-paper ring-1 ring-line'
              }`}
            >
              <p className="flex items-baseline gap-2">
                <span className="font-display text-5xl leading-none tracking-[-0.03em]">
                  {q.year}
                </span>
                <span className={i === QUALITY.length - 1 ? 'text-white/75' : 'text-ink-2'}>
                  .{q.month}
                </span>
              </p>
              <p className="mt-5 font-maru leading-relaxed font-bold">
                <Phrase>{q.title}</Phrase>
              </p>
              {i === QUALITY.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute -right-4 -bottom-6 font-display text-[7rem] leading-none text-white/10 italic"
                >
                  HACCP
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </section>

      {/* ─── 入室シミュレーション ─── */}
      <section aria-labelledby="hygiene-title" className="grain bg-blue-soft py-20 md:py-28">
        <div className="container-x">
          <SectionHeading
            en="Hygiene simulator"
            id="hygiene-title"
            title="作業場に入るまで。"
            lead={
              <p>
                衛生管理の設備を、作業場に入るまでの流れに沿ってご紹介します。「次の手順へ」を押して、順番にたどってみてください。
              </p>
            }
          />
          <div className="mt-12">
            <HygieneSimulator />
          </div>
        </div>
      </section>

      {/* ─── 設備紹介（4 分野）─── */}
      <section aria-labelledby="areas-title" className="container-x py-20 md:py-32">
        <SectionHeading en="Equipment" id="areas-title" title="設備紹介" />
        <nav aria-label="設備の分野" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {FACILITY_AREAS.map((a) => (
              <li key={a.id}>
                <a
                  href={`#${a.id}`}
                  className="inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-sm font-bold ring-1 ring-line transition hover:ring-ink/30"
                >
                  {a.title}
                  <ArrowIcon className="size-3.5 rotate-90 text-ink-3" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-14 space-y-20 md:space-y-28">
          {FACILITY_AREAS.map((area, i) => (
            <section
              key={area.id}
              id={area.id}
              aria-labelledby={`${area.id}-title`}
              className="grid scroll-mt-28 gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14"
            >
              <div className="lg:sticky lg:top-28 lg:self-start">
                <p aria-hidden="true" className="flex items-baseline gap-3">
                  <span className="font-display text-5xl leading-none text-pink-deep italic">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-sm tracking-[0.14em] text-ink-3 uppercase">
                    {area.en}
                  </span>
                </p>
                <h3 id={`${area.id}-title`} className="mt-4 text-[clamp(1.6rem,3vw,2.2rem)]">
                  {area.title}
                </h3>
                <p className="mt-4 text-ink-2">{area.body}</p>
              </div>
              <ul
                className={`grid gap-3 md:gap-4 ${
                  area.photos.length >= 5 ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-2'
                }`}
              >
                {area.photos.map((p, j) => (
                  <li
                    key={p.alt}
                    data-reveal="scale"
                    className={`relative overflow-clip rounded-[1.25rem] bg-cream-2 ${
                      area.photos.length % 2 === 1 && j === 0
                        ? 'col-span-2 aspect-[16/9]'
                        : 'aspect-[4/3]'
                    }`}
                  >
                    <Image
                      src={p.src}
                      alt={p.alt}
                      fill
                      sizes="(min-width: 1024px) 24vw, 46vw"
                      className="object-cover"
                    />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>

      {/* ─── 工程の流れ ─── */}
      <section aria-labelledby="flow-title" className="on-dark bg-night py-20 text-cream md:py-28">
        <div className="container-x">
          <SectionHeading
            en="Flow"
            id="flow-title"
            title="工場内の流れ"
            tone="dark"
            lead={<p>工程ごとに部屋を分け、温度と衛生を管理しながら、出荷までつなげています。</p>}
          />
          <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
            {JOURNEY_STEPS.map((s, i) => (
              <li
                key={s.title}
                data-reveal
                className="relative flex items-center gap-4 rounded-2xl bg-night-2 p-4 ring-1 ring-cream/10 lg:flex-col lg:items-start lg:p-5"
              >
                <span className="font-display text-3xl leading-none text-pink italic">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-maru leading-snug font-bold">
                  <Phrase>{s.title}</Phrase>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="facility-contact" className="container-x py-24 md:py-32">
        <div className="grain flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-pink-soft p-8 md:flex-row md:items-center md:p-12">
          <div>
            <h2 id="facility-contact" className="text-2xl">
              品質管理や設備について
            </h2>
            <p className="mt-2 text-ink-2">
              ご不明な点やご相談がありましたら、いつでもお気軽にお問い合わせください。
            </p>
          </div>
          <ButtonLink href="/contact/">お問い合わせ</ButtonLink>
        </div>
      </section>
    </>
  )
}
