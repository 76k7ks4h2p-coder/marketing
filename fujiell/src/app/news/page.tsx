import type { Metadata } from 'next'
import Link from 'next/link'

import { ArrowIcon } from '@/components/ui/icons'
import { PageHero } from '@/components/ui/page-hero'
import { formatDate, NEWS } from '@/content/news'

export const metadata: Metadata = {
  title: 'お知らせ',
  description: '株式会社フジエールからのお知らせ一覧です。',
  alternates: { canonical: '/news/' },
}

export default function NewsPage() {
  return (
    <>
      <PageHero en="News" title="お知らせ" crumbs={[{ href: '/news/', label: 'お知らせ' }]} />
      <section aria-label="お知らせの一覧" className="container-x pb-24 md:pb-36">
        <ul className="border-t border-line">
          {NEWS.map((post) => (
            <li key={post.slug} className="border-b border-line">
              <Link
                href={`/news/${post.slug}/`}
                className="group grid gap-2 py-7 md:grid-cols-[9rem_8rem_1fr_auto] md:items-center md:gap-6 md:py-8"
              >
                <time
                  dateTime={post.date}
                  className="font-display text-sm tracking-[0.08em] text-ink-2"
                >
                  {formatDate(post.date)}
                </time>
                <span className="w-fit rounded-full bg-cream-2 px-3 py-0.5 text-xs font-bold text-ink-2">
                  {post.category}
                </span>
                <span className="text-lg font-medium transition-colors group-hover:text-blue">
                  {post.title}
                </span>
                <ArrowIcon className="hidden size-4 text-ink-3 transition-transform group-hover:translate-x-1 group-hover:text-blue md:block" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
