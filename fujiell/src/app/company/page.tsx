import type { Metadata } from 'next'
import Image from 'next/image'

import signature from '@/assets/company/president-signature.png'
import factoryDock from '@/assets/photos/factory-dock.jpg'
import president from '@/assets/photos/president.jpg'
import { MapEmbed } from '@/components/company/map-embed'
import { ExternalButton } from '@/components/ui/button'
import { PageHero } from '@/components/ui/page-hero'
import { Phrase } from '@/components/ui/phrase'
import { SectionHeading } from '@/components/ui/section-heading'
import { HISTORY } from '@/content/history'
import { COMPANY, yearsSinceFounding } from '@/content/site'

export const metadata: Metadata = {
  title: '会社情報',
  description:
    '株式会社フジエールの代表挨拶・会社概要・沿革・アクセス。1946年に畜産の売買から事業を興し、広島県福山市神辺町で食肉の製造・販売を行っています。',
  alternates: { canonical: '/company/' },
}

const PROFILE: { label: string; value: React.ReactNode }[] = [
  { label: '商号', value: COMPANY.name },
  {
    label: '本社',
    value: (
      <>
        〒{COMPANY.postalCode}
        <br />
        {COMPANY.address}
      </>
    ),
  },
  {
    label: '電話・FAX',
    value: (
      <>
        TEL{' '}
        <a href={COMPANY.telHref} className="tnum text-blue underline-offset-4 hover:underline">
          {COMPANY.tel}
        </a>
        <span className="mx-2 text-ink-3">/</span>FAX <span className="tnum">{COMPANY.fax}</span>
        <br />
        <span className="text-sm text-ink-2">営業時間 {COMPANY.businessHours}</span>
      </>
    ),
  },
  { label: COMPANY.representativeTitle, value: COMPANY.representative },
  { label: '創業', value: `${COMPANY.founded}（${COMPANY.foundedYear}年）` },
  { label: '設立年月日', value: `${COMPANY.established}（1983年）` },
  { label: '資本金', value: COMPANY.capital },
  { label: '従業員数', value: COMPANY.employees },
  { label: '事業内容', value: COMPANY.business },
  {
    label: '主要取引銀行',
    value: (
      <ul className="flex flex-wrap gap-2">
        {COMPANY.banks.map((b) => (
          <li key={b} className="rounded-full bg-cream-2 px-3 py-1 text-sm">
            {b}
          </li>
        ))}
      </ul>
    ),
  },
]

export default function CompanyPage() {
  const years = yearsSinceFounding()
  return (
    <>
      <PageHero
        en="Company"
        title="会社情報"
        crumbs={[{ href: '/company/', label: '会社情報' }]}
        lead={
          <p>
            1946年、畜産の売買から始まったフジエール。広島県福山市・神辺町で{years}
            年、安全で高品質な牛肉をお届けしてきました。
          </p>
        }
        image={factoryDock}
        imageAlt="フジエールの本社工場の外観"
      />

      {/* ページ内の目次 */}
      <nav aria-label="このページの目次" className="container-x">
        <ul className="flex flex-wrap gap-2 border-y border-line py-4 text-sm">
          {[
            ['#message', '代表挨拶'],
            ['#profile', '会社概要'],
            ['#history', '沿革'],
            ['#access', 'アクセス'],
          ].map(([href, label]) => (
            <li key={href}>
              <a
                href={href}
                className="inline-flex items-center rounded-full px-4 py-2 font-bold transition hover:bg-cream-2"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* ─── 代表挨拶 ─── */}
      <section id="message" aria-labelledby="message-title" className="container-x py-20 md:py-32">
        <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1fr] lg:gap-20">
          <figure
            className="relative mx-auto w-full max-w-md lg:sticky lg:top-28"
            data-reveal="scale"
          >
            <div className="relative aspect-[4/5] overflow-clip rounded-[2rem] bg-cream-2">
              <Image
                src={president}
                alt={`${COMPANY.representativeTitle} ${COMPANY.representative}`}
                fill
                sizes="(min-width: 1024px) 28rem, 90vw"
                placeholder="blur"
                className="object-cover object-[center_30%]"
              />
            </div>
            <figcaption className="mt-4 text-sm text-ink-2">
              {COMPANY.representativeTitle}
              <span className="ml-3 font-maru text-lg font-bold text-ink">
                {COMPANY.representative}
              </span>
            </figcaption>
          </figure>
          <div>
            <SectionHeading en="Message" id="message-title" title="代表挨拶" />
            <p className="palt mt-8 font-maru text-[clamp(1.35rem,2.4vw,1.9rem)] leading-[1.6] font-bold">
              <Phrase>お客様に寄り添い、</Phrase>
              <br className="hidden md:inline" />
              <Phrase>信頼される企業であり続けたい。</Phrase>
            </p>
            <div className="mt-8 space-y-6 text-ink-2">
              <p>
                当社は畜産の売買から事業を起こし、70年以上の歴史を持っています。長年にわたり、食肉事業・食肉生活文化・地域社会の発展に貢献し、お客様の食生活の向上と健康・幸福に貢献すべく、安全で高品質の商品の提供に精進を重ねて参りました。
              </p>
              <p>
                今後も、消費者・お得意先のニーズに応え、安全・安心・美味しい牛肉を追求し、社員と共に食肉事業の更なる発展に邁進してまいります。私たちは、お客様に寄り添い、信頼される企業であり続けたいと思います。
              </p>
              <p>
                また、地域社会に貢献するため、社会貢献活動も積極的に展開してまいります。これからも、社会の発展とお客様の幸せに貢献することを使命とし、日々努力してまいります。
              </p>
            </div>
            <Image
              src={signature}
              alt={`${COMPANY.name} ${COMPANY.representativeTitle} ${COMPANY.representative}`}
              sizes="320px"
              className="mt-10 ml-auto h-auto w-64 md:w-80"
            />
          </div>
        </div>
      </section>

      {/* ─── 会社概要 ─── */}
      <section
        id="profile"
        aria-labelledby="profile-title"
        className="grain bg-cream-2 py-20 md:py-28"
      >
        <div className="container-x grid gap-10 lg:grid-cols-[0.32fr_1fr] lg:gap-16">
          <SectionHeading en="Profile" id="profile-title" title="会社概要" />
          <dl className="rounded-[2rem] bg-paper px-6 py-2 ring-1 ring-line md:px-10 md:py-4">
            {PROFILE.map((row) => (
              <div
                key={row.label}
                className="grid gap-1 border-b border-line py-5 last:border-b-0 md:grid-cols-[11rem_1fr] md:gap-6"
              >
                <dt className="text-sm font-bold text-ink-2">{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ─── 沿革 ─── */}
      <section id="history" aria-labelledby="history-title" className="container-x py-20 md:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.32fr_1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              en="History"
              id="history-title"
              title="沿革"
              lead={<p>1946年の創業から、いまに続く歩みです。</p>}
            />
            <p className="mt-6 flex items-center gap-2 text-xs text-ink-2">
              <span className="size-2.5 rounded-full bg-pink-deep" aria-hidden="true" />
              品質・衛生に関する出来事
            </p>
          </div>
          <ol className="relative">
            <span
              aria-hidden="true"
              data-grow
              className="absolute top-2 bottom-2 left-[0.45rem] w-px origin-top bg-ink/20 md:left-[9.95rem]"
            />
            {HISTORY.map((h, i) => {
              const showYear = i === 0 || HISTORY[i - 1].year !== h.year
              return (
                <li
                  key={`${h.year}-${h.month}`}
                  data-reveal
                  className="relative grid gap-1 pb-9 pl-9 last:pb-0 md:grid-cols-[9.5rem_1fr] md:gap-10 md:pl-0"
                >
                  <p className="flex items-baseline gap-2 md:justify-end md:pr-4">
                    <span
                      className={`font-display text-3xl leading-none tracking-[-0.02em] md:text-4xl ${showYear ? '' : 'md:invisible'}`}
                    >
                      {h.year}
                    </span>
                    <span className="text-sm whitespace-nowrap text-ink-2">{h.month}月</span>
                  </p>
                  <span
                    aria-hidden="true"
                    className={`absolute top-1.5 left-0 size-[0.95rem] rounded-full ring-4 ring-cream md:left-[9.5rem] ${
                      h.quality ? 'bg-pink-deep' : 'bg-ink'
                    }`}
                  />
                  <p className="md:pl-6">
                    <Phrase>{h.title}</Phrase>
                    {h.quality ? (
                      <span className="ml-2 inline-block rounded-full bg-pink-soft px-2.5 py-0.5 align-middle text-xs font-bold text-pink-deep">
                        品質・衛生
                      </span>
                    ) : null}
                  </p>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      {/* ─── アクセス ─── */}
      <section id="access" aria-labelledby="access-title" className="container-x pb-24 md:pb-32">
        <div className="grid gap-10 rounded-[2rem] bg-paper p-6 ring-1 ring-line md:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:p-14">
          <div>
            <SectionHeading en="Access" id="access-title" title="アクセス" />
            <dl className="mt-8 space-y-5">
              <div>
                <dt className="text-sm font-bold text-ink-2">所在地</dt>
                <dd className="mt-1">
                  〒{COMPANY.postalCode}
                  <br />
                  {COMPANY.address}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-bold text-ink-2">最寄り駅</dt>
                <dd className="mt-1">{COMPANY.nearestStation}</dd>
              </div>
              <div>
                <dt className="text-sm font-bold text-ink-2">お電話</dt>
                <dd className="mt-1">
                  <a
                    href={COMPANY.telHref}
                    className="tnum text-blue underline-offset-4 hover:underline"
                  >
                    {COMPANY.tel}
                  </a>
                  <span className="ml-2 text-sm text-ink-2">（{COMPANY.businessHours}）</span>
                </dd>
              </div>
            </dl>
            <ExternalButton href={COMPANY.mapUrl} className="mt-8">
              Google マップで開く
            </ExternalButton>
          </div>
          <MapEmbed />
        </div>
      </section>
    </>
  )
}
