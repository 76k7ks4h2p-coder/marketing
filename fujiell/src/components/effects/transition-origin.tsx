'use client'

import { useEffect } from 'react'

/*
 * ページ遷移の「円が広がる」起点を決める。
 * サイト内リンクを押した位置（キーボード操作ならリンクの中心、ブラウザの戻る・進むなら画面の中心）を
 * CSS 変数（--vt-x / --vt-y / --vt-r）として <html> に置き、::view-transition-new が参照する。
 */
export function TransitionOrigin() {
  useEffect(() => {
    const root = document.documentElement
    const set = (x: number, y: number) => {
      const w = window.innerWidth
      const h = window.innerHeight
      const r = Math.hypot(Math.max(x, w - x), Math.max(y, h - y))
      root.style.setProperty('--vt-x', `${Math.round(x)}px`)
      root.style.setProperty('--vt-y', `${Math.round(y)}px`)
      root.style.setProperty('--vt-r', `${Math.ceil(r)}px`)
    }
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href]')
      if (!(link instanceof HTMLAnchorElement) || link.target === '_blank') return
      const url = new URL(link.href, location.href)
      if (url.origin !== location.origin || url.pathname === location.pathname) return
      if (e.detail === 0) {
        const r = link.getBoundingClientRect()
        set(r.left + r.width / 2, r.top + r.height / 2)
      } else {
        set(e.clientX, e.clientY)
      }
    }
    const onPop = () => set(window.innerWidth / 2, window.innerHeight / 2)
    onPop()
    document.addEventListener('click', onClick, true)
    window.addEventListener('popstate', onPop)
    return () => {
      document.removeEventListener('click', onClick, true)
      window.removeEventListener('popstate', onPop)
    }
  }, [])
  return null
}
