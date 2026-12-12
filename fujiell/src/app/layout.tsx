import type { Metadata, Viewport } from 'next'
import { Fraunces, Zen_Kaku_Gothic_New, Zen_Maru_Gothic } from 'next/font/google'

import { FujiMarkSymbol } from '@/components/brand/logo'
import { Cursor } from '@/components/effects/cursor'
import { SmoothScroll } from '@/components/effects/smooth-scroll'
import { TransitionOrigin } from '@/components/effects/transition-origin'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { ALLOW_INDEXING, COMPANY, SITE_URL } from '@/content/site'

import './globals.css'

// 本文：Zen Kaku Gothic New / 見出し：Zen Maru Gothic（ロゴの丸ゴシックと呼応）/ 欧文・数字：Fraunces
// 日本語フォントは Google Fonts の分割（unicode-range）ファイルを自前配信し、使う文字の分だけ読み込まれる
const zenKaku = Zen_Kaku_Gothic_New({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-zen-kaku',
  display: 'swap',
  preload: false,
})

const zenMaru = Zen_Maru_Gothic({
  weight: ['500', '700', '900'],
  subsets: ['latin'],
  variable: '--font-zen-maru',
  display: 'swap',
  preload: false,
})

const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['SOFT', 'WONK', 'opsz'],
  variable: '--font-fraunces',
  display: 'swap',
})

const DESCRIPTION =
  '1946年創業、広島県福山市神辺町の食肉会社。生産から加工、販売まで一貫した自社管理で、宮崎牛・オリーブ牛・清麻呂・はこだて大沼牛など、安全で高品質な牛肉をお届けしています。'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${COMPANY.name}｜広島県福山市の食肉加工・卸｜Meat is Meal`,
    template: `%s｜${COMPANY.name}`,
  },
  description: DESCRIPTION,
  applicationName: COMPANY.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    siteName: COMPANY.name,
    title: `${COMPANY.name}｜Meat is Meal`,
    description: DESCRIPTION,
    url: '/',
  },
  twitter: { card: 'summary_large_image' },
  formatDetection: { telephone: false },
  robots: ALLOW_INDEXING ? { index: true, follow: true } : { index: false, follow: false },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#fbf6ee',
}

/**
 * 初めてトップページを開いたときだけイントロを流す（同じタブでは 1 回だけ）。
 * 最初の描画より前に <html data-intro> を立てる必要があるため、body の先頭で同期的に実行する。
 * JS の読み込みが遅れても画面が止まらないよう、一定時間で必ず解除する。
 */
const INTRO_SCRIPT = `(function(){try{var d=document.documentElement,s=sessionStorage;if(location.pathname!=='/'||location.hash||s.getItem('fj-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;s.setItem('fj-intro','1');d.setAttribute('data-intro','');d.setAttribute('data-intro-played','');d.style.setProperty('--intro-year',String(new Date().getFullYear()));setTimeout(function(){d.removeAttribute('data-intro');d.removeAttribute('data-intro-played')},9000)}catch(e){}})()`

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: COMPANY.name,
  url: SITE_URL,
  logo: `${SITE_URL}/apple-icon.png`,
  slogan: COMPANY.tagline,
  foundingDate: COMPANY.foundedIso,
  telephone: '+81-84-967-0003',
  faxNumber: '+81-84-967-1518',
  address: {
    '@type': 'PostalAddress',
    postalCode: COMPANY.postalCode,
    addressRegion: COMPANY.prefecture,
    addressLocality: COMPANY.city,
    streetAddress: COMPANY.street,
    addressCountry: 'JP',
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ja"
      data-scroll-behavior="smooth"
      className={`${zenKaku.variable} ${zenMaru.variable} ${fraunces.variable}`}
      // イントロ用の属性（data-intro / --intro-year）は描画前のスクリプトが付け外しする
      suppressHydrationWarning
    >
      <body className="min-h-dvh antialiased">
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <a
          href="#main"
          className="fixed top-3 left-3 z-[100] -translate-y-24 rounded-full bg-ink px-5 py-3 text-sm font-bold text-cream transition focus:translate-y-0"
        >
          本文へスキップ
        </a>
        <FujiMarkSymbol />
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
        <SmoothScroll />
        <TransitionOrigin />
        <Cursor />
      </body>
    </html>
  )
}
