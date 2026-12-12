import type { Metadata } from 'next'

import { ContactForm } from '@/components/contact/contact-form'
import { PhoneIcon } from '@/components/ui/icons'
import { PageHero } from '@/components/ui/page-hero'
import { COMPANY } from '@/content/site'

export const metadata: Metadata = {
  title: 'お問い合わせ',
  description: `株式会社フジエールへのお問い合わせ。お電話（${COMPANY.tel}／${COMPANY.businessHours}）またはフォームから、商品・お取引・採用についてお気軽にご相談ください。`,
  alternates: { canonical: '/contact/' },
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        en="Contact"
        title="お問い合わせ"
        crumbs={[{ href: '/contact/', label: 'お問い合わせ' }]}
        lead={
          <p>
            商品・お取引・採用などについて、お気軽にご相談ください。お急ぎの場合は、お電話がスムーズです。
          </p>
        }
      />
      <section aria-label="お問い合わせ方法" className="container-x pb-24 md:pb-36">
        <div className="grid items-start gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
          <aside className="on-dark rounded-[2rem] bg-blue p-7 text-white md:p-10 lg:sticky lg:top-28">
            <h2 className="text-xl">お電話でのお問い合わせ</h2>
            <a href={COMPANY.telHref} className="group mt-6 flex items-center gap-4">
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-white/15 transition group-hover:bg-white/25">
                <PhoneIcon className="size-6" />
              </span>
              <span className="font-display text-[clamp(1.5rem,2.4vw,2.4rem)] leading-none tracking-[0.02em] whitespace-nowrap">
                {COMPANY.tel}
              </span>
            </a>
            <p className="mt-4 text-sm text-white/80">受付時間 {COMPANY.businessHours}</p>
            <hr className="my-8 border-white/20" />
            <dl className="space-y-3 text-sm">
              <div className="flex gap-3">
                <dt className="w-10 shrink-0 text-white/70">FAX</dt>
                <dd className="tnum">{COMPANY.fax}</dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-10 shrink-0 text-white/70">住所</dt>
                <dd>
                  〒{COMPANY.postalCode}
                  <br />
                  {COMPANY.address}
                </dd>
              </div>
            </dl>
          </aside>
          <div>
            <h2 className="mb-5 text-xl">メールでのお問い合わせ</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
