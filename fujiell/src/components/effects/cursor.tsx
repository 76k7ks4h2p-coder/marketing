'use client'

import { useEffect, useRef, useState } from 'react'

/*
 * 文脈に合わせたカーソル。
 * - data-cursor="Drag|まわす" の要素の上では、カーソルが丸いラベルに変わり、少し遅れてついてくる
 * - data-magnetic の要素（主要なボタン）は、カーソルの方へ少し引き寄せられる
 * マウス操作の端末で、「視差効果を減らす」設定がオフのときだけ動く。ふだんの矢印カーソルはそのまま使う。
 */

type Label = { main: string; sub?: string }

export function Cursor() {
  const ref = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState<Label | null>(null)
  const [pressed, setPressed] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const forced = window.matchMedia('(forced-colors: active)')
    if (!fine.matches || reduced.matches || forced.matches) return
    const root = document.documentElement
    root.setAttribute('data-cursor-ready', '')

    const pos = { x: -200, y: -200, cx: -200, cy: -200 }
    let raf = 0
    let target: Element | null = null
    let magnet: HTMLElement | null = null

    const tick = () => {
      raf = 0
      pos.cx += (pos.x - pos.cx) * 0.22
      pos.cy += (pos.y - pos.cy) * 0.22
      el.style.transform = `translate3d(${pos.cx.toFixed(1)}px, ${pos.cy.toFixed(1)}px, 0)`
      if (Math.abs(pos.x - pos.cx) > 0.2 || Math.abs(pos.y - pos.cy) > 0.2) {
        raf = requestAnimationFrame(tick)
      }
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const releaseMagnet = () => {
      if (magnet) magnet.style.transform = ''
      magnet = null
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const first = pos.x < -100
      pos.x = e.clientX
      pos.y = e.clientY
      if (first) {
        pos.cx = pos.x
        pos.cy = pos.y
      }
      kick()

      const node = e.target instanceof Element ? e.target : null
      // ラベル付きの領域
      const area = node?.closest('[data-cursor]') ?? null
      if (area !== target) {
        target = area
        const raw = area?.getAttribute('data-cursor')
        if (raw) {
          const [main, sub] = raw.split('|')
          setLabel({ main, sub })
        } else {
          setLabel(null)
        }
      }
      // 引き寄せられるボタン
      const mag = node?.closest<HTMLElement>('[data-magnetic]') ?? null
      if (mag !== magnet) releaseMagnet()
      if (mag) {
        magnet = mag
        const r = mag.getBoundingClientRect()
        const dx = e.clientX - (r.left + r.width / 2)
        const dy = e.clientY - (r.top + r.height / 2)
        mag.style.transform = `translate3d(${(dx * 0.2).toFixed(1)}px, ${(dy * 0.28).toFixed(1)}px, 0)`
      }
    }
    const onLeave = () => {
      target = null
      setLabel(null)
      releaseMagnet()
    }
    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    root.addEventListener('pointerleave', onLeave)
    window.addEventListener('blur', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      releaseMagnet()
      root.removeAttribute('data-cursor-ready')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      root.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('blur', onLeave)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[90] hidden [[data-cursor-ready]_&]:block"
    >
      <div
        className={`-mt-10 -ml-10 grid size-20 place-items-center rounded-full bg-ink/90 text-cream shadow-[0_16px_40px_-16px_rgb(43_32_27/0.6)] backdrop-blur transition-[scale,opacity] duration-500 ease-spring ${
          label
            ? pressed
              ? 'scale-[0.82] opacity-100'
              : 'scale-100 opacity-100'
            : 'scale-[0.2] opacity-0'
        }`}
      >
        <span className="flex flex-col items-center leading-none">
          <span className="font-display text-[1.05rem] italic">{label?.main}</span>
          {label?.sub ? (
            <span className="mt-1 text-[0.6rem] font-bold tracking-[0.12em] text-cream/75">
              {label.sub}
            </span>
          ) : null}
        </span>
      </div>
    </div>
  )
}
