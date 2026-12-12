import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ArrowIcon, ChevronIcon } from '@/components/ui/icons'
import { Breadcrumbs } from '@/components/ui/page-hero'
import { formatDate, NEWS } from '@/content/news'
import { COMPANY, SITE_URL } from '@/content/site'
import { Phrase } from '@/components/ui/phrase'

export const dynamicParams = false

export function generateStaticParams() {
  return NEWS.map((post) => ({ slug: post.slug }))
}

const findPost = (slug: string) => NEWS.find((p) => p.slug === slug)

export async function generateMetadata(props: PageProps<'/news/[slug]'>): Promise<Metadata> {
  const { slug } = await props.params
  const post = findPost(slug)
  if (!post) return {}
  const description = post.body
    .map((b) => ('text' in b ? b.text : b.name))
    .join(' ')
    .slice(0, 110)
  return {
    title: post.title,
    description,
    alternates: { canonical: `/news/${post.slug}/` },
    openGraph: { type: 'article', title: post.title, description, url: `/news/${post.slug}/` },
  }
}

export default async function NewsPostPage(props: PageProps<'/news/[slug]'>) {
  const { slug } = await props.params
  const post = findPost(slug)
  if (!post) notFound()

  const index = NEWS.indexOf(post)
  const newer = NEWS[index - 1]
  const older = NEWS[index + 1]
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: post.title,
    datePublished: post.date,
    mainEntityOfPage: `${SITE_URL}/news/${post.slug}/`,
    publisher: { '@type': 'Organization', name: COMPANY.name },
  }

  return (
    <article className="bg-marble pt-28 pb-24 md:pt-36 md:pb-36">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <div className="container-x">
        <Breadcrumbs
          items={[
            { href: '/news/', label: 'お知らせ' },
            { href: `/news/${post.slug}/`, label: post.title },
          ]}
        />
        <div className="mx-auto mt-12 max-w-3xl">
          <p className="flex items-center gap-3 text-sm">
            <time dateTime={post.date} className="font-display tracking-[0.08em] text-ink-2">
              {formatDate(post.date)}
            </time>
            <span className="rounded-full bg-paper px-3 py-0.5 text-xs font-bold text-ink-2 ring-1 ring-line">
              {post.category}
            </span>
          </p>
          <h1 className="intro-rise mt-4 text-[clamp(1.7rem,3.6vw,2.6rem)] leading-[1.45]">
            <Phrase>{post.title}</Phrase>
          </h1>
          <div className="mt-10 rounded-[2rem] bg-paper p-7 ring-1 ring-line md:p-12">
            <div className="space-y-5 text-[1.02rem] leading-[2]">
              {post.body.map((block, i) => {
                if (block.type === 'h') {
                  return (
                    <h2 key={i} className="pt-4 text-xl">
                      {block.text}
                    </h2>
                  )
                }
                if (block.type === 'brand') {
                  return (
                    <p key={i}>
                      <Link
                        href={block.href}
                        className="group inline-flex items-center gap-3 rounded-full bg-cream-2 py-2 pr-4 pl-5 font-maru text-lg font-bold transition hover:bg-pink-soft"
                      >
                        {block.name}
                        <ArrowIcon className="size-4 text-pink-deep transition-transform group-hover:translate-x-1" />
                      </Link>
                    </p>
                  )
                }
                return <p key={i}>{block.text}</p>
              })}
            </div>
          </div>

          <nav aria-label="前後のお知らせ" className="mt-10 grid gap-3 sm:grid-cols-2">
            {older ? (
              <Link
                href={`/news/${older.slug}/`}
                className="group flex items-center gap-3 rounded-2xl bg-paper p-5 ring-1 ring-line transition hover:ring-ink/30"
              >
                <ChevronIcon dir="left" className="size-4 shrink-0 text-ink-3" />
                <span>
                  <span className="block text-xs text-ink-2">前のお知らせ</span>
                  <span className="block font-medium group-hover:text-blue">{older.title}</span>
                </span>
              </Link>
            ) : (
              <span />
            )}
            {newer ? (
              <Link
                href={`/news/${newer.slug}/`}
                className="group flex items-center justify-end gap-3 rounded-2xl bg-paper p-5 text-right ring-1 ring-line transition hover:ring-ink/30"
              >
                <span>
                  <span className="block text-xs text-ink-2">次のお知らせ</span>
                  <span className="block font-medium group-hover:text-blue">{newer.title}</span>
                </span>
                <ChevronIcon className="size-4 shrink-0 text-ink-3" />
              </Link>
            ) : null}
          </nav>
          <p className="mt-10 text-center">
            <Link href="/news/" className="inline-flex items-center gap-2 font-bold text-blue">
              お知らせ一覧へ
              <ArrowIcon className="size-4" />
            </Link>
          </p>
        </div>
      </div>
    </article>
  )
}
