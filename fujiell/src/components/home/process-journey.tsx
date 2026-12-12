'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

import mascotDiag from '@/assets/mascot/diag-front-right.png'
import { scrollToY } from '@/components/effects/smooth-scroll'
import { ArrowIcon } from '@/components/ui/icons'
import { JOURNEY_STEPS } from '@/content/facility'

/*
 * 「安心が、食卓に届くまで」— 工程を横に旅する。
 * - 広い画面：セクションを画面に固定し、縦スクロールに合わせて横へ進む（見出しも列の先頭に並ぶ）
 * - スマホ・タブレット、または「視差効果を減らす」設定：横スワイプ（スクロールスナップ）
 * どちらの場合も、下の番号ボタンで好きな工程へ移動できる。
 */

const STEPS = JOURNEY_STEPS

export function ProcessJourney() {
  const sectionRef = useRef<HTMLElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [pinned, setPinned] = useState(false)
  const [height, setHeight] = useState<number>()
  const [active, setActive] = useState(0)
  const dist = useRef(0)

  useEffect(() => {
    const section = sectionRef.current
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!section || !viewport || !track) return

    const wide = window.matchMedia('(min-width: 1024px) and (min-height: 640px)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0
    let isPinned = false

    const update = () => {
      raf = 0
      let progress: number
      if (isPinned) {
        const rect = section.getBoundingClientRect()
        progress = dist.current > 0 ? Math.min(1, Math.max(0, -rect.top / dist.current)) : 0
        track.style.transform = `translate3d(${(-progress * dist.current).toFixed(1)}px,0,0)`
      } else {
        const max = viewport.scrollWidth - viewport.clientWidth
        progress = max > 0 ? viewport.scrollLeft / max : 0
      }
      section.style.setProperty('--progress', progress.toFixed(4))
      // 左端（番号ボタンで合わせる位置）から半枚ぶんの所までに来た工程を「現在」にする。
      // 最後まで送ったときは、最後の工程を「現在」にする
      const cards = track.querySelectorAll<HTMLElement>('[data-step]')
      const edge =
        viewport.getBoundingClientRect().left +
        (parseFloat(getComputedStyle(track).paddingLeft) || 0) +
        (cards[0]?.offsetWidth ?? 0) * 0.5
      let idx = 0
      cards.forEach((card, i) => {
        if (card.getBoundingClientRect().left < edge) idx = i
      })
      if (progress > 0.985) idx = cards.length - 1
      setActive(idx)
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    const layout = () => {
      isPinned = wide.matches && !reduced.matches
      setPinned(isPinned)
      track.style.transform = ''
      if (isPinned) {
        dist.current = Math.max(0, track.scrollWidth - viewport.clientWidth)
        setHeight(window.innerHeight + dist.current)
      } else {
        dist.current = 0
        setHeight(undefined)
      }
      schedule()
    }

    layout()
    const ro = new ResizeObserver(layout)
    ro.observe(viewport)
    ro.observe(track)
    wide.addEventListener('change', layout)
    reduced.addEventListener('change', layout)
    window.addEventListener('scroll', schedule, { passive: true })
    viewport.addEventListener('scroll', schedule, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      wide.removeEventListener('change', layout)
      reduced.removeEventListener('change', layout)
      window.removeEventListener('scroll', schedule)
      viewport.removeEventListener('scroll', schedule)
    }
  }, [])

  const goTo = (i: number) => {
    const section = sectionRef.current
    const viewport = viewportRef.current
    const track = trackRef.current
    const card = track?.querySelectorAll<HTMLElement>('[data-step]')[i]
    if (!section || !viewport || !track || !card) return
    const behavior = window.matchMedia('(prefers-reduced-motion: no-preference)').matches
      ? 'smooth'
      : 'auto'
    const offset = card.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft)
    if (pinned) {
      const top = window.scrollY + section.getBoundingClientRect().top
      scrollToY(top + Math.min(dist.current, Math.max(0, offset)))
    } else {
      viewport.scrollTo({ left: offset, behavior })
    }
  }

  const heading = (
    <div>
      <p
        aria-hidden="true"
        className="flex items-center gap-2.5 font-display text-lg text-pink italic"
      >
        <span className="marble-dot size-3.5" />
        From our factory to your table
      </p>
      <h2
        id="journey-title"
        className="palt mt-3 text-[clamp(1.75rem,3.4vw,2.85rem)] leading-[1.35] text-cream"
      >
        安心が、
        <br className={pinned ? '' : 'sm:hidden'} />
        食卓に届くまで。
      </h2>
      <p className="mt-4 max-w-xl text-[0.98rem] text-cream/70">
        温度管理された自社工場で、カットから包装、出荷まで。工程ごとに部屋を分け、衛生と品質を守っています。
      </p>
    </div>
  )
  const facilityLink = (
    <Link
      href="/facility/"
      className="group inline-flex items-center gap-2 rounded-full border border-cream/30 px-5 py-2.5 text-sm font-bold tracking-[0.06em] transition hover:border-cream/70 hover:bg-cream/10"
    >
      品質・設備をくわしく見る
      <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
    </Link>
  )
  const cardWidth = pinned ? 'w-[min(25rem,29vw)]' : 'w-[78vw] max-w-[25rem] sm:w-[22rem]'

  return (
    <section
      ref={sectionRef}
      aria-labelledby="journey-title"
      className="on-dark relative bg-night text-cream"
      style={{ height }}
    >
      <div
        className={
          pinned ? 'sticky top-0 flex h-svh flex-col overflow-clip pt-20' : 'py-20 md:py-28'
        }
      >
        {pinned ? null : (
          <div className="container-x flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
            {heading}
            <div className="flex flex-col items-start gap-3">
              {facilityLink}
              <p className="text-sm text-cream/60" aria-hidden="true">
                横にスワイプして見る →
              </p>
            </div>
          </div>
        )}

        <div
          ref={viewportRef}
          role="region"
          aria-label="工程の一覧"
          tabIndex={pinned ? undefined : 0}
          className={
            pinned
              ? 'flex min-h-0 flex-1 items-center'
              : 'mt-10 snap-x snap-mandatory scroll-px-[calc(max(0px,(100vw_-_1320px)_/_2)_+_clamp(1.25rem,4vw,3rem))] [scrollbar-width:thin] [scrollbar-color:rgb(251_246_238/0.25)_transparent] overflow-x-auto overscroll-x-contain pb-6'
          }
        >
          <div
            ref={trackRef}
            className="relative flex w-max items-stretch gap-5 px-[calc(max(0px,(100vw_-_1320px)_/_2)_+_clamp(1.25rem,4vw,3rem))] will-change-transform md:gap-7"
          >
            {pinned ? (
              <div className="flex w-[min(26rem,30vw)] shrink-0 flex-col justify-center gap-8 pr-6">
                {heading}
                <div>{facilityLink}</div>
              </div>
            ) : null}
            <ol className="flex gap-5 md:gap-7">
              {STEPS.map((step, i) => (
                <li
                  key={step.title}
                  data-step
                  className={`group relative flex shrink-0 snap-start flex-col overflow-clip rounded-[1.75rem] bg-night-2 ring-1 ring-cream/8 ${cardWidth}`}
                >
                  <div
                    className={`relative overflow-clip ${pinned ? 'h-[clamp(11rem,36svh,21rem)]' : 'aspect-[4/3]'}`}
                  >
                    <Image
                      src={step.photo.src}
                      alt={step.photo.alt}
                      fill
                      sizes="(min-width: 1024px) 29vw, 78vw"
                      className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-4 left-4 rounded-full bg-night/70 px-3 py-1 font-display text-xs tracking-[0.12em] text-cream uppercase backdrop-blur"
                    >
                      {step.en}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <p
                      aria-hidden="true"
                      className="font-display text-5xl leading-none text-pink italic"
                    >
                      {String(i + 1).padStart(2, '0')}
                    </p>
                    <h3 className="mt-3 text-xl">
                      <span className="sr-only">工程{i + 1}：</span>
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[0.92rem] leading-[1.85] text-cream/70">{step.body}</p>
                  </div>
                </li>
              ))}
              <li
                className={`relative flex shrink-0 snap-start flex-col justify-between overflow-clip rounded-[1.75rem] bg-pink p-7 text-ink ${cardWidth}`}
              >
                <div>
                  <p aria-hidden="true" className="font-display text-5xl leading-[0.95] italic">
                    Meat is
                    <br />
                    Meal.
                  </p>
                  <h3 className="mt-5 text-xl">そして、食卓へ。</h3>
                  <p className="mt-2 text-[0.92rem] leading-[1.85] text-ink/75">
                    こうして届いたお肉が、だれかの“ごはん”になる。それが、私たちの仕事です。
                  </p>
                </div>
                <Image
                  src={mascotDiag}
                  alt=""
                  sizes="180px"
                  className="mt-4 ml-auto h-auto w-32 translate-y-12 -rotate-3 md:w-40"
                />
              </li>
            </ol>
          </div>
        </div>

        {/* 進み具合と、工程へのジャンプ */}
        <div className={`container-x ${pinned ? 'pt-5 pb-7' : 'mt-6'}`}>
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute top-1/2 right-0 left-0 h-px -translate-y-1/2 bg-cream/15"
            />
            <div
              aria-hidden="true"
              className="absolute top-1/2 left-0 h-px w-full origin-left bg-pink"
              style={{ transform: 'translateY(-50%) scaleX(var(--progress, 0))' }}
            />
            <ol className="relative flex justify-between" aria-label="工程へ移動">
              {STEPS.map((step, i) => (
                <li key={step.title}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`工程${i + 1}「${step.title}」へ移動`}
                    aria-current={active === i ? 'step' : undefined}
                    className={`grid size-9 place-items-center rounded-full font-display text-sm transition duration-300 md:size-10 ${
                      active === i
                        ? 'scale-110 bg-pink text-ink'
                        : i < active
                          ? 'bg-night-3 text-cream'
                          : 'bg-night-2 text-cream/60 ring-1 ring-cream/15 hover:text-cream'
                    }`}
                  >
                    {i + 1}
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <p
            aria-hidden="true"
            className="mt-3 text-center text-xs tracking-[0.12em] text-cream/60"
          >
            {active + 1} / {STEPS.length}　{STEPS[active].title}
          </p>
        </div>
      </div>
    </section>
  )
}
