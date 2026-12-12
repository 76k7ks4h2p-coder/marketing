'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'

import mascotFront from '@/assets/mascot/front.png'
import { Logo } from '@/components/brand/logo'
import { ArrowIcon, PhoneIcon } from '@/components/ui/icons'
import { COMPANY, NAV_ITEMS } from '@/content/site'

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href)
}

export function SiteHeader() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const isHome = pathname === '/'

  // スクロール量に応じて背景を付け、下方向へ読み進めている間は隠す（本文の邪魔をしない）
  useEffect(() => {
    let lastY = window.scrollY
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        setScrolled(y > 24)
        const delta = y - lastY
        if (Math.abs(delta) > 6) {
          setHidden(delta > 0 && y > 320)
          lastY = y
        }
        ticking = false
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = useCallback((restoreFocus = true) => {
    setOpen(false)
    if (restoreFocus) toggleRef.current?.focus()
  }, [])

  // 画面遷移したらメニューを閉じる
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setOpen(false)
  }

  // メニュー表示中：背景のスクロールを止め、Esc で閉じ、フォーカスをメニュー内に閉じ込める
  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    const prevOverflow = root.style.overflow
    root.style.overflow = 'hidden'
    const focusables = () =>
      Array.from(
        menuRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [],
      )
    focusables()[0]?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        close()
        return
      }
      if (e.key !== 'Tab') return
      const items = [toggleRef.current, ...focusables()].filter(Boolean) as HTMLElement[]
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      root.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
    }
  }, [open, close])

  const solid = scrolled || !isHome || open

  return (
    <>
      <header
        style={{ viewTransitionName: 'site-header' }}
        className={`site-header fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-out-expo ${
          hidden && !open ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div
          className={`transition-[background-color,box-shadow] duration-500 ${
            solid
              ? 'bg-cream/85 shadow-[0_1px_0_rgb(43_32_27/0.08)] backdrop-blur-xl backdrop-saturate-150'
              : 'bg-transparent'
          }`}
        >
          <div className="container-x flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
            <Link
              href="/"
              className="-m-1 rounded-xl p-1"
              aria-label="株式会社フジエール トップページ"
            >
              <Logo />
            </Link>

            <nav aria-label="メインメニュー" className="hidden lg:block">
              <ul className="flex items-center gap-0.5 xl:gap-1.5">
                {NAV_ITEMS.map((item) => {
                  const active = isActive(pathname, item.href)
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? 'page' : undefined}
                        className="group relative flex flex-col items-center rounded-full px-3 py-1.5 leading-tight xl:px-4"
                      >
                        <span className="text-[0.92rem] font-medium tracking-[0.06em]">
                          {item.label}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`font-display text-[0.62rem] tracking-[0.14em] uppercase transition-colors ${
                            active ? 'text-pink-deep' : 'text-ink-3 group-hover:text-blue'
                          }`}
                        >
                          {item.en}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`absolute -bottom-1 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-pink-deep transition-transform duration-300 ${
                            active ? 'scale-100' : 'scale-0 group-hover:scale-75'
                          }`}
                        />
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-3">
              <a
                href={COMPANY.telHref}
                className="hidden items-center gap-2 rounded-full px-2 py-1 text-sm font-medium tracking-wider 2xl:flex"
              >
                <PhoneIcon className="size-4 text-blue" />
                <span className="tnum">{COMPANY.tel}</span>
              </a>
              <Link
                href="/contact/"
                data-magnetic=""
                className="hidden h-11 items-center gap-2 rounded-full bg-blue px-5 text-[0.92rem] font-bold tracking-[0.08em] text-white shadow-[0_8px_24px_-10px_rgb(0_94_194/0.8)] transition hover:-translate-y-0.5 hover:bg-blue-deep md:inline-flex"
              >
                お問い合わせ
                <ArrowIcon className="size-4" />
              </Link>
              <button
                ref={toggleRef}
                type="button"
                className="grid size-12 place-items-center rounded-full bg-ink text-cream transition hover:scale-105 lg:hidden"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'メニューを閉じる' : 'メニューを開く'}
                onClick={() => (open ? close(false) : setOpen(true))}
              >
                <span aria-hidden="true" className="relative block h-3 w-5">
                  <span
                    className={`absolute left-0 block h-0.5 w-5 rounded bg-current transition-all duration-300 ${
                      open ? 'top-[5px] rotate-45' : 'top-0'
                    }`}
                  />
                  <span
                    className={`absolute left-0 block h-0.5 w-5 rounded bg-current transition-all duration-300 ${
                      open ? 'top-[5px] -rotate-45' : 'top-[10px]'
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* モバイルメニュー（transform を持つ header の外に置き、画面全体を覆えるようにする） */}
      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="メニュー"
        hidden={!open}
        className="fixed inset-0 z-40 overflow-y-auto bg-cream pt-[4.5rem] lg:hidden"
      >
        <div className="container-x flex min-h-full flex-col pb-10">
          <nav aria-label="メニュー（モバイル）" className="mt-6">
            <ul className="divide-y divide-line border-y border-line">
              {[{ href: '/', label: 'トップ', en: 'Home' }, ...NAV_ITEMS].map((item, i) => (
                <li
                  key={item.href}
                  className="intro-rise"
                  style={{ '--d': 50 * i } as React.CSSProperties}
                >
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? 'page' : undefined}
                    className="flex items-center justify-between py-4"
                    onClick={() => close(false)}
                  >
                    <span className="font-maru text-xl font-bold tracking-[0.06em]">
                      {item.label}
                    </span>
                    <span className="font-display text-sm tracking-[0.14em] text-ink-3 uppercase">
                      {item.en}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-8 grid gap-3">
            <Link
              href="/contact/"
              onClick={() => close(false)}
              className="flex h-14 items-center justify-center gap-2 rounded-full bg-blue font-bold tracking-[0.08em] text-white"
            >
              お問い合わせフォーム
              <ArrowIcon className="size-4" />
            </Link>
            <a
              href={COMPANY.telHref}
              className="flex h-14 items-center justify-center gap-2 rounded-full border border-ink/15 bg-paper font-bold tracking-wider"
            >
              <PhoneIcon className="size-4 text-blue" />
              <span className="tnum">{COMPANY.tel}</span>
              <span className="text-xs font-medium text-ink-2">（{COMPANY.businessHours}）</span>
            </a>
          </div>
          <div className="relative mt-auto flex items-end justify-between pt-10">
            <p
              className="font-display text-4xl leading-none text-pink-deep italic"
              aria-hidden="true"
            >
              Meat is
              <br />
              Meal.
            </p>
            <Image src={mascotFront} alt="" sizes="112px" className="h-auto w-28 -rotate-6" />
          </div>
        </div>
      </div>
    </>
  )
}
