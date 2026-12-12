'use client'

import Lenis from 'lenis'
import { useEffect } from 'react'

/*
 * マウスホイールのスクロールをなめらかにする（Lenis）。
 * - タッチ操作の端末・「視差効果を減らす」設定では使わず、ブラウザ標準のスクロールのまま
 * - ページ内リンク（#）は、固定ヘッダーの高さ（scroll-padding-top）を考慮してなめらかに移動する
 */

let lenis: Lenis | null = null

/** なめらかなスクロールが有効ならその仕組みで、無効ならブラウザ標準で、指定の位置へスクロールする */
export function scrollToY(top: number) {
  if (lenis) {
    lenis.scrollTo(top, { duration: 1.2 })
    return
  }
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' })
}

/** スクロールの勢いに合わせて、[data-scroll-skew] の要素（流れる帯の文字など）を少し傾ける */
function skewWithVelocity({ velocity }: Lenis) {
  const deg = Math.max(-7, Math.min(7, velocity * -0.3))
  const value = Math.abs(deg) < 0.05 ? '' : `skewX(${deg.toFixed(2)}deg)`
  document.querySelectorAll<HTMLElement>('[data-scroll-skew]').forEach((el) => {
    el.style.transform = value
  })
}

export function SmoothScroll() {
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!fine.matches || reduced.matches) return
    const instance = new Lenis({
      autoRaf: true,
      lerp: 0.11,
      anchors: true,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
    })
    lenis = instance
    instance.on('scroll', skewWithVelocity)
    const stop = () => {
      instance.destroy()
      lenis = null
      skewWithVelocity({ velocity: 0 } as Lenis)
    }
    const onMotionChange = () => {
      if (reduced.matches) stop()
    }
    reduced.addEventListener('change', onMotionChange)
    return () => {
      reduced.removeEventListener('change', onMotionChange)
      stop()
    }
  }, [])
  return null
}
