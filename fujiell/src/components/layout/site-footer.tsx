import Image from 'next/image'
import Link from 'next/link'

import mascotBack from '@/assets/mascot/back.png'
import { FujiMark } from '@/components/brand/logo'
import { ArrowIcon, ExternalIcon, PhoneIcon } from '@/components/ui/icons'
import { COMPANY, NAV_ITEMS } from '@/content/site'

export function SiteFooter() {
  return (
    <footer className="on-dark relative overflow-hidden bg-night text-cream">
      {/* 背面を向いたマスコット：ページの終わりを「見送る」演出 */}
      <Image
        src={mascotBack}
        alt=""
        sizes="(min-width: 1024px) 220px, 140px"
        className="pointer-events-none absolute right-[6%] bottom-0 h-auto w-[140px] translate-y-[18%] opacity-95 lg:w-[220px]"
      />

      <div className="relative container-x pt-20 pb-10 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p
              aria-hidden="true"
              className="font-display text-[clamp(3.5rem,11vw,9.5rem)] leading-[0.85] tracking-[-0.03em] text-pink italic"
            >
              Meat is
              <br />
              Meal.
            </p>
            <div className="mt-10 flex items-center gap-4">
              <span className="grid size-14 place-items-center rounded-full bg-cream p-1.5 text-blue">
                <FujiMark className="size-full" />
              </span>
              <div>
                <p className="font-maru text-xl font-bold tracking-[0.08em]">{COMPANY.name}</p>
                <p className="text-sm text-cream/70">SINCE {COMPANY.foundedYear}</p>
              </div>
            </div>
            <address className="mt-6 text-[0.95rem] leading-8 text-cream/85 not-italic">
              〒{COMPANY.postalCode} {COMPANY.address}
              <br />
              TEL{' '}
              <a href={COMPANY.telHref} className="tnum underline-offset-4 hover:underline">
                {COMPANY.tel}
              </a>{' '}
              / FAX <span className="tnum">{COMPANY.fax}</span>
              <br />
              営業時間 {COMPANY.businessHours}
            </address>
            <a
              href={COMPANY.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm text-cream/80 underline-offset-4 hover:text-cream hover:underline"
            >
              Google マップで開く
              <ExternalIcon className="size-3.5" />
              <span className="sr-only">（新しいタブで開きます）</span>
            </a>
          </div>

          <div className="grid content-start gap-10 sm:grid-cols-2">
            <nav aria-label="フッターメニュー">
              <p className="font-display text-xs tracking-[0.2em] text-cream/55 uppercase">Menu</p>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <Link href="/" className="hover:text-pink">
                    トップ
                  </Link>
                </li>
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="hover:text-pink">
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/privacy/" className="hover:text-pink">
                    プライバシーポリシー
                  </Link>
                </li>
              </ul>
            </nav>
            <div>
              <p className="font-display text-xs tracking-[0.2em] text-cream/55 uppercase">
                Contact
              </p>
              <p className="mt-4 text-sm leading-7 text-cream/80">
                商品・お取引・採用に関するご相談は、お電話またはフォームからお気軽にどうぞ。
              </p>
              <div className="mt-5 grid gap-3">
                <a
                  href={COMPANY.telHref}
                  className="flex h-12 items-center gap-2 rounded-full border border-cream/25 px-5 font-bold tracking-wider transition hover:border-cream/60"
                >
                  <PhoneIcon className="size-4 text-pink" />
                  <span className="tnum">{COMPANY.tel}</span>
                </a>
                <Link
                  href="/contact/"
                  className="flex h-12 items-center justify-between gap-2 rounded-full bg-cream px-5 font-bold tracking-[0.08em] text-night transition hover:bg-pink"
                >
                  お問い合わせフォーム
                  <ArrowIcon className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 右下のマスコットと重ならないよう、右側をあけておく */}
        <div className="mt-20 flex flex-col gap-2 border-t border-cream/15 pt-6 pr-36 text-xs text-cream/60 sm:flex-row sm:items-center sm:gap-8 lg:pr-64">
          <p>© {COMPANY.name}</p>
          <p className="font-display tracking-[0.2em] uppercase">
            Fukuyama, Hiroshima — Since 1946
          </p>
        </div>
      </div>
    </footer>
  )
}
