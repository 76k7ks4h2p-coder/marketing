'use client'

import { useEffect, useState } from 'react'

const CHAPTERS = [
  { id: 'about-title', label: 'About', ja: 'フジエールについて' },
  { id: 'numbers-title', label: 'Numbers', ja: '数字で見る' },
  { id: 'brand-title', label: 'Brands', ja: '取扱ブランド' },
  { id: 'journey-title', label: 'Process', ja: '食卓までの道のり' },
  { id: 'mascot-title', label: 'Mascot', ja: '公式マスコット' },
  { id: 'recruit-title', label: 'Recruit', ja: '採用情報' },
  { id: 'news-title', label: 'News', ja: 'お知らせ' },
  { id: 'contact-title', label: 'Contact', ja: 'お問い合わせ' },
] as const

/**
 * トップページの目次（広い画面のみ）。いま読んでいる章を左端に示し、押すとその章へ移る。
 * mix-blend-mode: difference で、明るい面でも暗い面でも読める。
 */
export function ChapterIndex() {
  const [active, setActive] = useState(-1)

  useEffect(() => {
    const sections = CHAPTERS.map((c) => {
      const heading = document.getElementById(c.id)
      return heading?.closest('section') ?? heading
    })
    const footer = document.querySelector('footer')
    let raf = 0
    const update = () => {
      raf = 0
      const mid = window.innerHeight * 0.5
      let index = -1
      sections.forEach((s, i) => {
        if (s && s.getBoundingClientRect().top <= mid) index = i
      })
      if (footer && footer.getBoundingClientRect().top <= mid) index = -1
      setActive(index)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  const shown = active >= 0

  return (
    <nav
      aria-label="このページの目次"
      className={`fixed top-1/2 left-[clamp(1rem,1.6vw,2rem)] z-40 hidden -translate-y-1/2 text-white mix-blend-difference transition-opacity duration-500 [@media(min-width:90rem)]:block ${
        shown ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <p
        key={active}
        aria-hidden="true"
        className="chapter-label mb-5 ml-px rotate-180 font-display text-[0.7rem] tracking-[0.32em] uppercase [writing-mode:vertical-rl]"
      >
        {shown ? CHAPTERS[active].label : ''}
      </p>
      <ol className="grid">
        {CHAPTERS.map((c, i) => {
          const current = i === active
          return (
            <li key={c.id}>
              <a
                href={`#${c.id}`}
                aria-current={current ? 'true' : undefined}
                className="group flex h-7 items-center gap-2.5 rounded-sm"
              >
                <span
                  aria-hidden="true"
                  className={`h-px bg-current transition-[width,opacity] duration-500 ease-out-expo ${
                    current ? 'w-9' : 'w-3.5 opacity-60 group-hover:w-6 group-hover:opacity-100'
                  }`}
                />
                <span
                  className={`tnum font-display text-[0.68rem] tracking-[0.14em] transition-opacity duration-300 ${
                    current ? '' : 'opacity-0 group-hover:opacity-80 group-focus-visible:opacity-80'
                  }`}
                >
                  {String(i + 1).padStart(2, '0')}
                  <span className="sr-only">
                    {' '}
                    {c.label}（{c.ja}）
                  </span>
                </span>
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
