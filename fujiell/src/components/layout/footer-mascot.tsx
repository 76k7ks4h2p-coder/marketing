'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

import back from '@/assets/mascot/back.png'
import diagBack from '@/assets/mascot/diag-back-right.png'
import diagFront from '@/assets/mascot/diag-front-right.png'
import front from '@/assets/mascot/front.png'
import side from '@/assets/mascot/side-right.png'
import { scrollToY } from '@/components/effects/smooth-scroll'

/** 後ろ姿 → 横 → 正面。1 コマずつ送って「振り向く」 */
const FRAMES = [back, diagBack, side, diagFront, front]
const STEP = 75

/**
 * フッターで背中を向けて見送るマスコット。
 * ページの終わりまで来ると振り向いて「またね」。押すとページの先頭へ戻る。
 */
export function FooterMascot() {
  const ref = useRef<HTMLButtonElement>(null)
  const [frame, setFrame] = useState(0)
  const [greeted, setGreeted] = useState(false)
  const [hover, setHover] = useState(false)
  // 吹き出しの文言は、振り向いた理由に合わせて切り替える（消えていく間は変えない）
  const [label, setLabel] = useState('またきてね！')
  const target = hover || greeted ? FRAMES.length - 1 : 0
  const point = () => {
    setLabel('↑ うえへ もどる')
    setHover(true)
  }

  // 画面に入ったら一度だけ振り向いて、しばらくしたらまた背中を向ける
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let timer = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        timer = window.setTimeout(() => {
          setLabel('またきてね！')
          setGreeted(true)
          timer = window.setTimeout(() => setGreeted(false), 2600)
        }, 450)
      },
      { threshold: 0.7 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      window.clearTimeout(timer)
    }
  }, [])

  // 目標のコマまで 1 コマずつ進める（動きを減らす設定では一気に切り替える）
  useEffect(() => {
    if (frame === target) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const id = window.setTimeout(
      () => setFrame(reduced ? target : frame + Math.sign(target - frame)),
      reduced ? 0 : STEP,
    )
    return () => window.clearTimeout(id)
  }, [frame, target])

  const facing = frame === FRAMES.length - 1

  return (
    <button
      ref={ref}
      type="button"
      aria-label="ページの先頭へ戻る"
      data-cursor="Top|上へ"
      onPointerEnter={(e) => e.pointerType === 'mouse' && point()}
      onPointerLeave={() => setHover(false)}
      onFocus={point}
      onBlur={() => setHover(false)}
      onClick={() => {
        scrollToY(0)
        document.getElementById('main')?.focus({ preventScroll: true })
      }}
      className="group absolute right-[6%] bottom-0 z-10 w-[140px] translate-y-[18%] rounded-[2rem] outline-offset-[-0.75rem] lg:w-[220px]"
    >
      <span
        aria-hidden="true"
        className={`absolute -top-2 left-1/2 z-10 -translate-x-1/2 -translate-y-full rounded-full bg-cream px-3.5 py-1.5 font-maru text-xs font-black tracking-[0.06em] whitespace-nowrap text-night shadow-lg transition-[opacity,scale] duration-300 ease-spring lg:text-sm ${
          facing ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
        }`}
      >
        {label}
      </span>
      <span className="relative block aspect-[458/602]">
        {FRAMES.map((src, i) => (
          <Image
            key={i}
            src={src}
            alt=""
            fill
            sizes="(min-width: 1024px) 220px, 140px"
            className={`object-contain object-bottom transition-transform duration-500 ease-spring group-active:scale-95 ${
              i === frame ? '' : 'invisible'
            }`}
          />
        ))}
      </span>
    </button>
  )
}
