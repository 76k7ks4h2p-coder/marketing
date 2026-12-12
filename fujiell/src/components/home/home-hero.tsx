'use client'

import { type CSSProperties, useEffect, useRef, useState } from 'react'

import { FujiMark } from '@/components/brand/logo'
import { MarblingCanvas, type MarblingControl } from '@/components/effects/marbling-canvas'
import { MascotTurntable } from '@/components/mascot/mascot-turntable'
import { ButtonLink } from '@/components/ui/button'

/*
 * トップのヒーロー「Meat is Meal.」
 * 1. 背面で和牛の霜降り（WebGL）が流れ、手前のクリーム色の紙は文字の形だけ抜けている
 *    （mix-blend-mode: lighten。黒い文字の部分だけ下の霜降りが見える）
 * 2. 初回の訪問では、画面いっぱいの霜降りが「Meal.」のピリオドへ吸い込まれて始まる（イントロ）
 * 3. スクロールすると、今度はピリオドから霜降りがあふれ出し、画面を満たしてから次の章へ
 * 4. マウスを近づけた文字だけ太く、シャープになる（可変フォント Fraunces の wght / SOFT 軸）
 * 「視差効果を減らす」設定では、固定表示・イントロ・文字の変形をすべて行わない。
 */

/** 万一イントロの終わりを検知できなかったときに、強制的に終える時間（ms） */
const INTRO_FAILSAFE = 6000

const LINE1 = 'Meat is'
const LINE2 = 'Meal'

const clamp01 = (n: number) => Math.min(1, Math.max(0, n))

function Letters({ text }: { text: string }) {
  return (
    <>
      {Array.from(text).map((ch, i) =>
        ch === ' ' ? (
          ' '
        ) : (
          <span key={i} data-letter="">
            {ch}
          </span>
        ),
      )}
    </>
  )
}

const d = (ms: number) => ({ '--d': ms }) as CSSProperties

export function HomeHero({ years, mascotLabel }: { years: number; mascotLabel: string }) {
  const rootRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const wordRef = useRef<HTMLParagraphElement>(null)
  const control = useRef<MarblingControl>({ zoom: 1 })
  const [pinned, setPinned] = useState(false)

  // ── スクロール：ピリオドから霜降りがあふれ出す ──
  useEffect(() => {
    const root = rootRef.current
    const stage = stageRef.current
    if (!root || !stage) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const tall = window.matchMedia('(min-height: 500px)')
    let raf = 0
    let isPinned = false

    const update = () => {
      raf = 0
      if (!isPinned) return
      const rect = root.getBoundingClientRect()
      const total = Math.max(1, root.offsetHeight - stage.offsetHeight)
      const p = clamp01(-rect.top / total)
      const flood = Math.pow(clamp01((p - 0.06) / 0.64), 3)
      stage.style.setProperty('--p', p.toFixed(4))
      stage.style.setProperty('--flood', flood.toFixed(4))
      control.current.zoom = 1 + flood * 0.9
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    const layout = () => {
      isPinned = !reduced.matches && tall.matches
      setPinned(isPinned)
      if (!isPinned) {
        stage.style.removeProperty('--p')
        stage.style.removeProperty('--flood')
        control.current.zoom = 1
      }
      schedule()
    }

    layout()
    reduced.addEventListener('change', layout)
    tall.addEventListener('change', layout)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(raf)
      reduced.removeEventListener('change', layout)
      tall.removeEventListener('change', layout)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  // ── カーソルに近い文字ほど太く・シャープに ──
  useEffect(() => {
    const word = wordRef.current
    if (!word) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const letters = Array.from(word.querySelectorAll<HTMLElement>('[data-letter]'))
    const current = letters.map(() => 0)
    const pointer = { x: -1e5, y: -1e5 }
    let raf = 0

    const tick = () => {
      raf = 0
      const radius = parseFloat(getComputedStyle(word).fontSize) * 0.95
      const rects = letters.map((el) => el.getBoundingClientRect())
      let moving = false
      letters.forEach((el, i) => {
        const r = rects[i]
        const dx = pointer.x - (r.left + r.width / 2)
        const dy = pointer.y - (r.top + r.height / 2)
        const target = Math.exp(-(dx * dx + dy * dy) / (radius * radius))
        current[i] += (target - current[i]) * 0.16
        if (Math.abs(target - current[i]) > 0.003) moving = true
        const k = current[i]
        el.style.fontVariationSettings = `'wght' ${Math.round(560 + 340 * k)}, 'SOFT' ${Math.round(100 - 100 * k)}, 'WONK' 1`
      })
      if (moving) raf = requestAnimationFrame(tick)
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      pointer.x = e.clientX
      pointer.y = e.clientY
      kick()
    }
    const onLeave = () => {
      pointer.x = -1e5
      pointer.y = -1e5
      kick()
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  // ── イントロ：霜降りがピリオドに収まったら終える。途中で何か操作されたら早送りする ──
  // （アニメーション自体は CSS。JS が遅れて読み込まれても、見た目は CSS だけで最後まで進む）
  useEffect(() => {
    const html = document.documentElement
    const root = rootRef.current
    if (!html.hasAttribute('data-intro') || !root) return
    const flood = root
      .querySelector('.hero-flood')
      ?.getAnimations()
      .find((a) => a instanceof CSSAnimation && a.animationName === 'flood-shrink')
    const events = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const
    let finished = false

    // 残りの登場アニメーションが済んだら「イントロぶん遅らせる」指定も外す（以後のページ移動に影響させない）
    const releaseDelays = () => {
      const header = document.querySelector('.site-header')
      const running = [...root.getAnimations({ subtree: true }), ...(header?.getAnimations() ?? [])]
      const finite = running.filter((a) => Number.isFinite(a.effect?.getComputedTiming().endTime))
      void Promise.allSettled(finite.map((a) => a.finished)).then(() =>
        html.removeAttribute('data-intro-played'),
      )
    }
    const finish = () => {
      if (finished) return
      finished = true
      html.removeAttribute('data-intro')
      events.forEach((ev) => window.removeEventListener(ev, skip, true))
      releaseDelays()
    }
    const skip = () => {
      if (finished || !flood || flood.playState === 'finished') return
      html.removeAttribute('data-intro-played')
      html.setAttribute('data-intro', 'skip')
      const delay = flood.effect?.getComputedTiming().delay ?? 0
      if (Number(flood.currentTime ?? 0) < delay) flood.currentTime = delay
      flood.updatePlaybackRate(3)
    }

    if (!flood) {
      finish()
      return
    }
    flood.finished.then(finish, finish)
    const failsafe = window.setTimeout(finish, INTRO_FAILSAFE)
    events.forEach((ev) => window.addEventListener(ev, skip, { capture: true, passive: true }))
    return () => {
      window.clearTimeout(failsafe)
      events.forEach((ev) => window.removeEventListener(ev, skip, true))
    }
  }, [])

  return (
    <section
      ref={rootRef}
      id="hero"
      aria-labelledby="hero-title"
      className="hero relative bg-cream"
      data-pin={pinned ? '' : undefined}
    >
      <div ref={stageRef} className="hero-stage isolate h-lvh min-h-[34rem] overflow-clip">
        {/* 1. 和牛の霜降り */}
        <div className="absolute inset-0 -z-10 bg-meat">
          <MarblingCanvas variant="wagyu" control={control} className="size-full" />
        </div>

        {/* 2. クリーム色の紙。黒い文字の部分だけ、下の霜降りが透けて見える */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cream mix-blend-lighten"
        >
          <div className="container-x pt-[var(--hero-top)]">
            <p ref={wordRef} className="hero-word">
              <span className="hero-line">
                <span>
                  <Letters text={LINE1} />
                </span>
              </span>
              <span className="hero-line text-right">
                <span>
                  <Letters text={LINE2} />
                  <span className="hero-dot">
                    <span className="hero-flood" />
                  </span>
                </span>
              </span>
            </p>
          </div>
        </div>

        {/* 3. 本文 */}
        <div className="hero-body relative container-x flex h-full flex-col pt-[var(--hero-top)]">
          <div className="hero-grid">
            <h1 id="hero-title" className="hero-copy hero-fade">
              <span className="sr-only">Meat is Meal. </span>
              <span
                className="intro-rise palt block font-maru text-[clamp(1.45rem,2.5vw,2.45rem)] leading-[1.5] font-bold"
                style={d(380)}
              >
                お肉は、だれかの
                <br />
                <span className="relative inline-block">
                  <span className="relative z-10">“ごはん”</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-[0.12em] h-[0.38em] rounded-full bg-pink/70"
                  />
                </span>
                になる。
              </span>
            </h1>
          </div>

          <div className="hero-fade mt-6 lg:mt-[max(1.5rem,4svh)] lg:max-w-[min(34rem,42%)]">
            <p
              className="intro-rise hero-lead text-[0.98rem] text-ink-2 md:text-[1.02rem]"
              style={d(480)}
            >
              1946年の創業から{years}
              年。広島県福山市・神辺町の自社工場で、生産から加工、販売まで一貫して管理し、安全で高品質な牛肉を食卓へお届けしています。
            </p>
            <div className="intro-rise flex flex-wrap gap-3 md:mt-6 lg:mt-8" style={d(580)}>
              <ButtonLink href="/brand/">取扱ブランドを見る</ButtonLink>
              <ButtonLink href="/contact/" variant="outline">
                お取引のご相談
              </ButtonLink>
            </div>
          </div>

          {/* マスコット（広い画面では「Meal.」の前に立つ） */}
          <div className="hero-mascot hero-fade">
            <div className="intro-pop" style={d(260)}>
              <MascotTurntable
                priority
                followPointer
                scrollTargetId="hero"
                scrollDegrees={360}
                label={mascotLabel}
                sizes="(min-width: 1024px) 24rem, 60vw"
              />
            </div>
          </div>
        </div>

        {/* 1 行目の右：回るバッジ */}
        <div aria-hidden="true" className="hero-badge hero-fade">
          <div className="intro-pop relative size-full" style={d(520)}>
            <svg
              viewBox="0 0 200 200"
              className="absolute inset-0 size-full motion-safe:animate-[plate-spin_28s_linear_infinite]"
            >
              <defs>
                <path id="hero-ring" d="M100 100m-80 0a80 80 0 1 1 160 0a80 80 0 1 1-160 0" />
              </defs>
              <text
                className="font-display"
                fontSize="15.5"
                letterSpacing="4.2"
                fill="currentColor"
              >
                <textPath href="#hero-ring">SINCE 1946 · FUKUYAMA · HIROSHIMA ·</textPath>
              </text>
            </svg>
            <FujiMark className="absolute inset-[31%] text-blue" />
          </div>
        </div>

        {/* 4. 霜降りがあふれたあとのひとこと */}
        <div
          aria-hidden="true"
          className="hero-statement pointer-events-none absolute inset-0 z-10 place-items-center px-6 text-center text-cream"
        >
          <div className="relative">
            <div className="absolute inset-[-45%_-25%] -z-10 bg-[radial-gradient(closest-side,rgb(48_5_11/0.86),rgb(48_5_11/0.5)_55%,transparent)]" />
            <p className="font-display text-[clamp(1.1rem,2vw,1.6rem)] italic">Since 1946</p>
            <p className="palt mt-4 font-maru text-[clamp(2rem,5.6vw,5rem)] leading-[1.3] font-black tracking-[0.04em] [text-shadow:0_2px_30px_rgb(52_6_12/0.6)]">
              安心・安全な食肉を、
              <br />
              食卓へ。
            </p>
          </div>
        </div>

        {/* 5. イントロ（初回のみ）：創業年から今年までを数える */}
        <div
          aria-hidden="true"
          className="hero-hud pointer-events-none absolute inset-0 z-20 place-items-center text-cream"
        >
          <div className="flex flex-col items-center">
            <FujiMark className="size-14 md:size-16" />
            <p className="hero-year tnum mt-4 font-display text-[clamp(4.5rem,13vw,10rem)] leading-none tracking-[-0.03em] italic" />
            <p className="mt-5 text-[0.7rem] tracking-[0.42em] uppercase">Meat is Meal</p>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="hero-fade absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] tracking-[0.3em] text-ink-2 uppercase lg:flex"
        >
          Scroll
          <span className="relative block h-10 w-px overflow-clip bg-ink/15">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_2s_var(--ease-out-expo)_infinite] bg-ink" />
          </span>
        </div>
      </div>
    </section>
  )
}
