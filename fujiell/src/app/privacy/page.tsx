import type { Metadata } from 'next'
import Link from 'next/link'

import { PageHero } from '@/components/ui/page-hero'
import { COMPANY } from '@/content/site'

/*
 * プライバシーポリシー（ひな形）。
 * 一般的な内容で作成しているため、公開前に必ず社内で内容と制定日をご確認ください。
 */

export const metadata: Metadata = {
  title: 'プライバシーポリシー',
  description: `${COMPANY.name}の個人情報の取り扱いについて。`,
  alternates: { canonical: '/privacy/' },
}

const SECTIONS: { title: string; body: React.ReactNode }[] = [
  {
    title: '個人情報の取得',
    body: (
      <p>
        当社は、お問い合わせフォーム・お電話・採用応募などを通じて、お名前、フリガナ、会社名・店舗名、電話番号、メールアドレス、お問い合わせ内容などの個人情報を、適正な手段により取得します。
      </p>
    ),
  },
  {
    title: '利用目的',
    body: (
      <>
        <p>取得した個人情報は、次の目的の範囲内で利用します。</p>
        <ul className="mt-3 list-disc space-y-1 pl-6">
          <li>お問い合わせ・ご相談への回答やご連絡のため</li>
          <li>商品のご案内、お見積り、お取引に関するご連絡のため</li>
          <li>採用選考および採用に関するご連絡のため</li>
        </ul>
      </>
    ),
  },
  {
    title: '第三者への提供',
    body: (
      <p>
        当社は、法令に基づく場合を除き、ご本人の同意を得ることなく個人情報を第三者に提供しません。
      </p>
    ),
  },
  {
    title: '業務の委託',
    body: (
      <p>
        当社は、利用目的の達成に必要な範囲で、メール配信などの業務を外部の事業者に委託する場合があります。その場合は、委託先に対して適切な監督を行います。
      </p>
    ),
  },
  {
    title: '安全管理',
    body: (
      <p>
        当社は、個人情報の漏えい、滅失またはき損の防止その他の安全管理のため、必要かつ適切な措置を講じます。
      </p>
    ),
  },
  {
    title: '開示・訂正・利用停止などのご請求',
    body: (
      <p>
        ご本人から、ご自身の個人情報の開示・訂正・追加・削除・利用停止などのご請求があった場合は、ご本人であることを確認のうえ、法令に従い速やかに対応します。
      </p>
    ),
  },
  {
    title: '地図の表示について',
    body: (
      <p>
        当サイトの「アクセス」に表示する地図は、ボタンを押したときにのみ Google
        マップを読み込みます。読み込んだ場合、Google LLC が Cookie
        などにより情報を取得することがあります。
      </p>
    ),
  },
  {
    title: '本ポリシーの変更',
    body: (
      <p>
        当社は、必要に応じて本ポリシーを変更することがあります。変更後の内容は、本ページに掲載した時点から効力を生じるものとします。
      </p>
    ),
  },
]

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        en="Privacy Policy"
        title="プライバシーポリシー"
        crumbs={[{ href: '/privacy/', label: 'プライバシーポリシー' }]}
        lead={
          <p>
            {COMPANY.name}
            （以下「当社」）は、お客様の個人情報を適切に取り扱うことを社会的責務と考え、以下のとおり取り扱います。
          </p>
        }
      />
      <section aria-label="プライバシーポリシーの本文" className="container-x pb-24 md:pb-36">
        <div className="mx-auto max-w-3xl rounded-[2rem] bg-paper p-7 ring-1 ring-line md:p-12">
          <ol className="space-y-10">
            {SECTIONS.map((s, i) => (
              <li key={s.title}>
                <h2 className="flex items-baseline gap-3 text-xl">
                  <span className="font-display text-2xl text-pink-deep italic">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {s.title}
                </h2>
                <div className="mt-3 text-ink-2">{s.body}</div>
              </li>
            ))}
          </ol>
          <div className="mt-12 border-t border-line pt-8">
            <h2 className="text-lg">お問い合わせ窓口</h2>
            <p className="mt-3 text-ink-2">
              {COMPANY.name}
              <br />〒{COMPANY.postalCode} {COMPANY.address}
              <br />
              TEL {COMPANY.tel}（受付 {COMPANY.businessHours}）
              <br />
              <Link href="/contact/" className="font-bold text-blue underline underline-offset-4">
                お問い合わせフォーム
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
