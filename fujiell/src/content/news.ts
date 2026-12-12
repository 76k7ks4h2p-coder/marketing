/**
 * お知らせ。現行サイトの記事をそのまま移行（URL も /news/news01/ などを維持）。
 * 記事を追加するときは先頭に追加する（日付の新しい順）。
 */
export type NewsBlock =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'brand'; name: string; href: string }

export type NewsPost = {
  slug: string
  date: string // YYYY-MM-DD
  category: 'お知らせ' | 'ブランド'
  title: string
  body: NewsBlock[]
}

export const NEWS: readonly NewsPost[] = [
  {
    slug: 'news02',
    date: '2023-07-30',
    category: 'ブランド',
    title: '取扱ブランドが追加しました。',
    body: [
      { type: 'p', text: '取扱ブランドに、以下の 2 ブランドを追加しました。' },
      { type: 'brand', name: '清麻呂', href: '/brand/#brand-03' },
      { type: 'brand', name: 'オリーブ牛', href: '/brand/#brand-02' },
    ],
  },
  {
    slug: 'news01',
    date: '2023-07-29',
    category: 'お知らせ',
    title: 'ホームページリニューアルのお知らせ',
    body: [
      { type: 'p', text: '平素は格別のお引き立てを賜り誠にありがとうございます。' },
      { type: 'p', text: 'この度、株式会社フジエールのホームページをリニューアルいたしました。' },
      {
        type: 'p',
        text: '皆様へのサービス向上に努めるべく、コンテンツの充実をはかってまいりたいと存じます。',
      },
      { type: 'p', text: '今後とも、どうぞ宜しくお願い申し上げます。' },
    ],
  },
]

export function formatDate(iso: string): string {
  return iso.replaceAll('-', '.')
}
