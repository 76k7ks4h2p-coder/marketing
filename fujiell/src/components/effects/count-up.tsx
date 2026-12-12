'use client'

import { useEffect, useRef, useState } from 'react'

type Props = {
  value: number
  /** 数え始めの値（年号などは 0 からだと長すぎるので途中から） */
  from?: number
  duration?: number
  className?: string
}

/**
 * 画面に入ったときに数字をカウントアップする。
 * サーバーでは最終値を描画し（JS なし・検索エンジンでも正しい値）、
 * 読み込み時点で画面外にある場合だけ、見えたときに数え始める。
 */
export function CountUp({ value, from = 0, duration = 1400, className = '' }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(value)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) return // すでに見えている

    let raf = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / duration)
          const eased = 1 - Math.pow(1 - t, 4)
          setShown(Math.round(from + (value - from) * eased))
          if (t < 1) raf = requestAnimationFrame(step)
        }
        raf = requestAnimationFrame(step)
      },
      { threshold: 0.6 },
    )
    // 画面外にあるうちに初期値へ戻しておく（ちらつかない）
    const arm = requestAnimationFrame(() => {
      setShown(from)
      io.observe(el)
    })
    return () => {
      cancelAnimationFrame(arm)
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [value, from, duration])

  return (
    <span ref={ref} className={`tnum ${className}`}>
      <span aria-hidden="true">{shown}</span>
      <span className="sr-only">{value}</span>
    </span>
  )
}
