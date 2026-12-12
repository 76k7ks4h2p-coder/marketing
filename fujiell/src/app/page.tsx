import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import mascotFront from '@/assets/mascot/front.png'
import cutting from '@/assets/photos/cutting.jpg'
import factoryStaff from '@/assets/photos/factory-staff.jpg'
import office from '@/assets/photos/office.jpg'
import team from '@/assets/photos/team.jpg'
import { CountUp } from '@/components/effects/count-up'
import { MarblingCanvas } from '@/components/effects/marbling-canvas'
import { Marquee } from '@/components/effects/marquee'
import { ScrollWords } from '@/components/effects/scroll-words'
import { ProcessJourney } from '@/components/home/process-journey'
import { OriginMap } from '@/components/map/origin-map'
import { MascotTurntable } from '@/components/mascot/mascot-turntable'
import { ButtonLink } from '@/components/ui/button'
import { ArrowIcon, PhoneIcon } from '@/components/ui/icons'
import { Phrase } from '@/components/ui/phrase'
import { SectionHeading } from '@/components/ui/section-heading'
import { BRANDS } from '@/content/brands'
import { HISTORY } from '@/content/history'
import { formatDate, NEWS } from '@/content/news'
import { COMPANY, MASCOT, yearsSinceFounding } from '@/content/site'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

const AWARDS = HISTORY.filter((h) => h.title.includes('表彰'))
const HACCP = HISTORY.find((h) => h.title.includes('広島HACCP'))

export default function HomePage() {
  const years = yearsSinceFounding()

  return (
    <>
      {/* ─── Hero ─────────────────────────────────────────── */}
      <section
        id="hero"
        aria-labelledby="hero-title"
        className="relative isolate overflow-clip bg-marble"
      >
        <MarblingCanvas className="absolute inset-0 -z-10 size-full" />
        <div className="container-x grid min-h-[100svh] items-center gap-6 pt-28 pb-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pt-28 lg:pb-20">
          <div className="relative z-10">
            <p className="intro-rise flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-ink-2 uppercase md:text-sm">
              <span className="h-px w-8 bg-ink/40" aria-hidden="true" />
              Since 1946 — Fukuyama, Hiroshima
            </p>
            <h1 id="hero-title" className="mt-5">
              <span
                className="block font-display text-[clamp(3.9rem,10.5vw,9.6rem)] leading-[0.86] font-normal tracking-[-0.035em] text-ink italic"
                style={{ fontVariationSettings: "'SOFT' 100, 'WONK' 1" }}
              >
                <span className="intro-clip">
                  <span style={{ '--d': 80 } as React.CSSProperties}>Meat is</span>
                </span>
                <br />
                <span className="intro-clip">
                  <span style={{ '--d': 200 } as React.CSSProperties}>
                    Meal<span className="text-pink-deep">.</span>
                  </span>
                </span>
              </span>
              <span
                className="intro-rise palt mt-6 block font-maru text-[clamp(1.45rem,2.9vw,2.4rem)] leading-[1.5] font-bold"
                style={{ '--d': 420 } as React.CSSProperties}
              >
                お肉は、だれかの
                <span className="relative inline-block">
                  <span className="relative z-10">“ごはん”</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-[0.12em] -z-0 h-[0.38em] rounded-full bg-pink/70"
                  />
                </span>
                になる。
              </span>
            </h1>
            <p
              className="intro-rise mt-6 max-w-[34rem] text-[0.98rem] text-ink-2 md:text-[1.05rem]"
              style={{ '--d': 520 } as React.CSSProperties}
            >
              1946年の創業から{years}
              年。広島県福山市・神辺町の自社工場で、生産から加工、販売まで一貫して管理し、安全で高品質な牛肉を食卓へお届けしています。
            </p>
            <div
              className="intro-rise mt-9 flex flex-wrap gap-3"
              style={{ '--d': 620 } as React.CSSProperties}
            >
              <ButtonLink href="/brand/">取扱ブランドを見る</ButtonLink>
              <ButtonLink href="/contact/" variant="outline">
                お取引のご相談
              </ButtonLink>
            </div>
          </div>

          {/* お皿の上のマスコット */}
          <div className="relative mx-auto w-[min(86vw,33rem)] lg:mr-0 lg:w-[min(42vw,36rem)]">
            <div
              className="intro-rise relative aspect-square"
              style={{ '--d': 260 } as React.CSSProperties}
            >
              <div
                aria-hidden="true"
                className="absolute inset-[7%] rounded-full bg-paper shadow-[0_50px_90px_-40px_rgb(120_50_40/0.45),inset_0_-14px_30px_-10px_rgb(43_32_27/0.08)]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-[13%] rounded-full ring-1 [box-shadow:inset_0_6px_20px_rgb(43_32_27/0.05)] ring-ink/8"
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 200 200"
                className="absolute inset-0 size-full animate-[plate-spin_60s_linear_infinite] text-ink-2"
              >
                <defs>
                  <path id="plate-ring" d="M100 100m-95 0a95 95 0 1 1 190 0a95 95 0 1 1-190 0" />
                </defs>
                <text
                  className="font-display"
                  fontSize="7.4"
                  letterSpacing="3.1"
                  fill="currentColor"
                >
                  <textPath href="#plate-ring">
                    MEAT IS MEAL · SINCE 1946 · FUJIELL · FUKUYAMA, HIROSHIMA · QUALITY BEEF ·
                  </textPath>
                </text>
              </svg>
              <div className="absolute bottom-[12%] left-1/2 w-[66%] -translate-x-1/2">
                <MascotTurntable
                  priority
                  followPointer
                  scrollTargetId="hero"
                  scrollDegrees={360}
                  label={`フジエール公式マスコット「${MASCOT.name}」`}
                  sizes="(min-width: 1024px) 26rem, 62vw"
                />
              </div>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] tracking-[0.3em] text-ink-2 uppercase md:flex"
        >
          Scroll
          <span className="relative block h-10 w-px overflow-clip bg-ink/15">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_2s_var(--ease-out-expo)_infinite] bg-ink" />
          </span>
        </div>
      </section>

      {/* ─── ブランドの帯 ───────────────────────────────────── */}
      <Marquee
        className="bg-blue py-4 text-cream md:py-5"
        items={[...BRANDS.map((b) => b.name), 'Meat is Meal']}
        separator={<span className="inline-block size-2 rounded-full bg-pink" />}
      />

      {/* ─── About ────────────────────────────────────────── */}
      <section aria-labelledby="about-title" className="container-x py-24 md:py-36">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[0.32fr_1fr]">
          <div>
            <p
              aria-hidden="true"
              className="flex items-center gap-2.5 font-display text-lg text-pink-deep italic"
            >
              <span className="marble-dot size-3.5" />
              About us
            </p>
            <h2 id="about-title" className="mt-3 text-xl">
              私たちについて
            </h2>
          </div>
          <div>
            <ScrollWords
              text="生産から加工、販売まで。一貫した自社管理で、安全と安心の品質をお届けします。"
              className="palt font-maru text-[clamp(1.7rem,4.1vw,3.3rem)] leading-[1.45] font-bold tracking-[0.02em]"
            />
            <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-12">
              <p className="text-ink-2" data-reveal>
                私たちは安心・安全な食肉を提供することをモットーに取り組んでいます。厳しい品質管理を徹底し、生産から販売までの全工程で安全性を最優先に考えています。お客様に安心して召し上がっていただける商品を提供することが私たちの大切な使命です。ご要望やお悩みがありましたら、いつでもお気軽にご相談ください。誠心誠意対応させていただきます。
              </p>
              <div className="flex flex-col items-start justify-end gap-6" data-reveal>
                <p className="font-maru text-lg leading-relaxed font-bold">
                  良質なお肉を提供するのが、
                  <br />
                  私たちのお仕事です。
                </p>
                <ButtonLink href="/company/" variant="ink">
                  会社情報を見る
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>

        {/* 写真のコラージュ */}
        <div className="mt-16 grid grid-cols-12 gap-3 md:mt-24 md:gap-5">
          <figure
            data-reveal="scale"
            className="relative col-span-12 aspect-[16/10] overflow-clip rounded-[1.75rem] md:col-span-7 md:row-span-2 md:aspect-auto"
          >
            <Image
              src={factoryStaff}
              alt="工場の前に並ぶフジエールのスタッフ"
              fill
              sizes="(min-width: 768px) 58vw, 92vw"
              placeholder="blur"
              className="object-cover"
            />
          </figure>
          <figure
            data-reveal="scale"
            className="relative col-span-6 aspect-[4/3] overflow-clip rounded-[1.75rem] md:col-span-5"
          >
            <Image
              src={cutting}
              alt="牛肉のブロックを切り分けるスタッフ"
              fill
              sizes="(min-width: 768px) 40vw, 46vw"
              placeholder="blur"
              className="object-cover"
            />
          </figure>
          <figure
            data-reveal="scale"
            className="relative col-span-6 aspect-[4/3] overflow-clip rounded-[1.75rem] md:col-span-5"
          >
            <Image
              src={office}
              alt="フジエールの事務所"
              fill
              sizes="(min-width: 768px) 40vw, 46vw"
              placeholder="blur"
              className="object-cover"
            />
          </figure>
        </div>
      </section>

      {/* ─── 数字で見るフジエール ───────────────────────────── */}
      <section aria-labelledby="numbers-title" className="grain bg-cream-2 py-20 md:py-28">
        <div className="container-x">
          <SectionHeading en="In numbers" id="numbers-title" title="数字で見る、フジエール。" />
          <dl className="mt-12 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
            {[
              {
                value: <CountUp value={COMPANY.foundedYear} from={1900} />,
                unit: '年',
                label: '創業',
                note: `${COMPANY.founded}、畜産の売買から事業を興しました。`,
              },
              {
                value: <CountUp value={years} />,
                unit: '年',
                label: '創業からの歩み',
                note: '1970年に工場を新築し、牛肉の卸売業へ。',
              },
              {
                value: <CountUp value={BRANDS.length} />,
                unit: 'ブランド',
                label: '取扱ブランド',
                note: BRANDS.map((b) => b.name).join('・'),
              },
              {
                value: <CountUp value={HACCP?.year ?? 2017} from={1990} />,
                unit: '年',
                label: '広島HACCP 認証',
                note: `食品衛生優良施設として ${AWARDS.length} 度の表彰（${AWARDS.map((a) => a.year).join('・')}年）。`,
              },
            ].map((item) => (
              <div
                key={item.label}
                data-reveal
                className="flex flex-col rounded-[1.5rem] bg-paper p-5 ring-1 ring-line md:p-7"
              >
                <dt className="order-2 mt-3 font-maru text-sm font-bold md:text-base">
                  {item.label}
                </dt>
                <dd className="order-1 flex items-baseline gap-1.5 text-blue">
                  <span className="font-display text-[clamp(2.6rem,6vw,4.6rem)] leading-none tracking-[-0.03em]">
                    {item.value}
                  </span>
                  <span className="text-sm font-bold">{item.unit}</span>
                </dd>
                <dd className="order-3 mt-2 text-xs leading-relaxed text-ink-2 md:text-[0.82rem]">
                  {item.note}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ─── 取扱ブランド × 産地マップ ──────────────────────── */}
      <section aria-labelledby="brand-title" className="origin container-x py-24 md:py-36">
        <SectionHeading
          en="Brand"
          id="brand-title"
          title="産地から、福山へ。"
          lead="豊かな自然環境が生み出す牛肉の真髄を追求し、厳選したブランド牛をお客様のもとへお届けしています。"
        />
        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <OriginMap className="mx-auto w-full max-w-[34rem] lg:sticky lg:top-28" />
          <ul className="grid gap-4 sm:grid-cols-2 md:gap-5">
            {BRANDS.map((b) => (
              <li key={b.id} data-reveal>
                <Link
                  href={`/brand/#${b.id}`}
                  data-origin-card={b.place}
                  className="group flex h-full flex-col overflow-clip rounded-[1.5rem] bg-paper ring-1 ring-line transition duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgb(43_32_27/0.4)]"
                >
                  <div className="relative aspect-[4/3] overflow-clip bg-cream-2">
                    <Image
                      src={b.cover}
                      alt={b.coverAlt}
                      fill
                      sizes="(min-width: 1024px) 24vw, (min-width: 640px) 46vw, 92vw"
                      className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-paper/90 px-3 py-1 text-xs font-bold backdrop-blur">
                      <span className="size-2 rounded-full bg-pink-deep" aria-hidden="true" />
                      {b.origin}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5 md:p-6">
                    <p
                      aria-hidden="true"
                      className="font-display text-xs tracking-[0.14em] text-ink-3 uppercase"
                    >
                      {b.en}
                    </p>
                    <h3 className="mt-1 text-xl">{b.name}</h3>
                    <p className="mt-2 flex-1 text-[0.85rem] leading-relaxed text-ink-2">
                      {b.catch}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-blue">
                      くわしく見る
                      <ArrowIcon className="size-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ─── 安心が届くまで ─────────────────────────────────── */}
      <ProcessJourney />

      {/* ─── 公式マスコット ─────────────────────────────────── */}
      <section
        aria-labelledby="mascot-title"
        className="grain relative overflow-clip bg-pink-soft py-24 md:py-32"
      >
        <div className="container-x grid items-center gap-12 md:grid-cols-[0.9fr_1fr] lg:gap-20">
          <div className="relative mx-auto w-[min(78vw,24rem)] md:order-2">
            <div
              aria-hidden="true"
              className="absolute inset-[-8%] rounded-full bg-[radial-gradient(closest-side,var(--color-paper),transparent)]"
            />
            <MascotTurntable
              autoRotate
              label={`公式マスコット「${MASCOT.name}」`}
              sizes="(min-width: 768px) 24rem, 78vw"
              className="relative"
            />
          </div>
          <div className="md:order-1">
            <SectionHeading
              en="Official character"
              id="mascot-title"
              title={
                <>
                  公式マスコット
                  <br />「{MASCOT.name}」
                </>
              }
              lead={
                <p>
                  霜降りもようのふわふわボディに、胸には創業の年「1946」のバッジ。フジエールの公式マスコットです。ドラッグして、ぐるっと
                  360° 眺めてみてください。
                </p>
              }
            />
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="チャームポイント">
              {['霜降りもよう', '1946 バッジ', 'ぽんぽんしっぽ'].map((t) => (
                <li
                  key={t}
                  className="rounded-full bg-paper px-4 py-1.5 text-sm font-bold text-pink-deep ring-1 ring-pink/50"
                >
                  {t}
                </li>
              ))}
            </ul>
            <ButtonLink href="/character/" variant="ink" className="mt-9">
              キャラクターページへ
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* ─── 採用 ─────────────────────────────────────────── */}
      <section aria-labelledby="recruit-title" className="container-x py-24 md:py-32">
        <div className="on-dark relative isolate overflow-clip rounded-[2rem] bg-night text-cream md:rounded-[2.5rem]">
          <Image
            src={team}
            alt="フジエールのスタッフの集合写真"
            fill
            sizes="(min-width: 1320px) 1224px, 92vw"
            placeholder="blur"
            className="-z-10 object-cover object-[center_35%] opacity-80"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-linear-to-t from-night via-night/55 to-night/5 md:bg-linear-to-r md:from-night/90 md:via-night/45 md:to-transparent"
          />
          <div className="flex min-h-[30rem] flex-col justify-end p-7 sm:p-10 md:min-h-[34rem] md:max-w-[42rem] md:justify-center md:p-14">
            <SectionHeading
              en="Recruit"
              id="recruit-title"
              tone="dark"
              title={
                <>
                  <Phrase>食卓の「おいしい」を、</Phrase>
                  <br />
                  いっしょに。
                </>
              }
              lead={
                <p>
                  フジエールは、従業員{COMPANY.employees}
                  の食肉会社です。温度管理と衛生管理を徹底した自社工場で、一人ひとりが品質を支えています。
                </p>
              }
            />
            <ButtonLink href="/recruit/" variant="light" className="mt-8 self-start">
              採用情報を見る
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* ─── お知らせ ─────────────────────────────────────── */}
      <section aria-labelledby="news-title" className="container-x pb-24 md:pb-32">
        <div className="grid gap-10 lg:grid-cols-[0.32fr_1fr] lg:gap-16">
          <div className="flex flex-row items-end justify-between gap-6 lg:flex-col lg:items-start lg:justify-start">
            <SectionHeading en="News" id="news-title" title="お知らせ" />
            <Link
              href="/news/"
              className="group inline-flex items-center gap-2 text-sm font-bold text-blue lg:mt-8"
            >
              一覧を見る
              <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <ul className="border-t border-line">
            {NEWS.map((post) => (
              <li key={post.slug} className="border-b border-line">
                <Link
                  href={`/news/${post.slug}/`}
                  className="group grid gap-2 py-6 md:grid-cols-[8rem_7rem_1fr_auto] md:items-center md:gap-6"
                >
                  <time
                    dateTime={post.date}
                    className="font-display text-sm tracking-[0.08em] text-ink-2"
                  >
                    {formatDate(post.date)}
                  </time>
                  <span className="w-fit rounded-full bg-cream-2 px-3 py-0.5 text-xs font-bold text-ink-2">
                    {post.category}
                  </span>
                  <span className="font-medium transition-colors group-hover:text-blue">
                    {post.title}
                  </span>
                  <ArrowIcon className="hidden size-4 text-ink-3 transition-transform group-hover:translate-x-1 group-hover:text-blue md:block" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ─── お問い合わせ ─────────────────────────────────── */}
      <section aria-labelledby="contact-title" className="container-x pb-24 md:pb-32">
        <div className="on-dark relative overflow-clip rounded-[2rem] bg-blue px-7 py-14 text-white sm:px-10 md:rounded-[2.5rem] md:px-14 md:py-20">
          <div
            aria-hidden="true"
            className="absolute -top-1/2 -right-1/4 size-[46rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.14),transparent)]"
          />
          <div className="relative grid items-end gap-10 lg:grid-cols-[1fr_auto]">
            <div>
              <p aria-hidden="true" className="font-display text-lg text-pink-soft italic">
                Contact
              </p>
              <h2
                id="contact-title"
                className="palt mt-3 text-[clamp(1.5rem,3.4vw,2.7rem)] leading-[1.4]"
              >
                <Phrase>お取引・商品についての</Phrase>
                <br />
                <Phrase>ご相談は、お気軽に。</Phrase>
              </h2>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
                <a href={COMPANY.telHref} className="group flex items-center gap-3">
                  <span className="grid size-12 place-items-center rounded-full bg-white/15">
                    <PhoneIcon className="size-5" />
                  </span>
                  <span>
                    <span className="block font-display text-3xl tracking-[0.04em] md:text-4xl">
                      {COMPANY.tel}
                    </span>
                    <span className="block text-xs text-white/75">
                      受付時間 {COMPANY.businessHours}
                    </span>
                  </span>
                </a>
                <ButtonLink href="/contact/" variant="light">
                  お問い合わせフォーム
                </ButtonLink>
              </div>
            </div>
            <Image
              src={mascotFront}
              alt=""
              sizes="208px"
              className="mx-auto -mb-24 h-auto w-40 rotate-6 md:-mb-28 md:w-52 lg:mx-0"
            />
          </div>
        </div>
      </section>
    </>
  )
}
