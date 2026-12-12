/**
 * 会社の基本情報。現行サイト（fujiell.jp）の「会社紹介」ページの記載に基づく。
 * 表記を変える場合はここだけを直せば、ヘッダー・フッター・構造化データ・各ページに反映される。
 */
export const COMPANY = {
  name: '株式会社フジエール',
  shortName: 'フジエール',
  tagline: 'Meat is Meal',
  postalCode: '720-2103',
  prefecture: '広島県',
  city: '福山市',
  street: '神辺町西中条883-5',
  address: '広島県福山市神辺町西中条883-5',
  tel: '084-967-0003',
  telHref: 'tel:0849670003',
  fax: '084-967-1518',
  businessHours: '8:00〜17:00',
  representative: '藤原 義允',
  representativeTitle: '代表取締役社長',
  founded: '昭和21年4月1日',
  foundedYear: 1946,
  foundedIso: '1946-04-01',
  established: '昭和58年6月1日',
  capital: '1,000万円',
  employees: '17名（パート含む）',
  business: '食品の製造・販売 等',
  nearestStation: 'JR福塩線 湯田村駅',
  banks: [
    '広島銀行',
    '備後信用組合',
    'JA福山市',
    'しまなみ信用金庫',
    '商工中金（商工組合中央金庫）',
  ],
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('広島県福山市神辺町西中条883-5 株式会社フジエール'),
  mapEmbedUrl:
    'https://www.google.com/maps?output=embed&q=' +
    encodeURIComponent('広島県福山市神辺町西中条883-5'),
} as const

/** 公式マスコット。名前は素材のファイル名（gyugyu）から付けた仮の表記。正式名称が決まったらここを変更する。 */
export const MASCOT = {
  name: 'ぎゅうぎゅう',
  romaji: 'GYUGYU',
} as const

/** 創業からの年数（4月1日を創業日として数える） */
export function yearsSinceFounding(now: Date = new Date()): number {
  const anniversaryPassed = now.getMonth() > 3 || (now.getMonth() === 3 && now.getDate() >= 1)
  return now.getFullYear() - COMPANY.foundedYear - (anniversaryPassed ? 0 : 1)
}

export type NavItem = {
  href: string
  label: string
  en: string
}

export const NAV_ITEMS: readonly NavItem[] = [
  { href: '/company/', label: '会社情報', en: 'Company' },
  { href: '/brand/', label: '取扱ブランド', en: 'Brand' },
  { href: '/facility/', label: '品質・設備', en: 'Facility' },
  { href: '/character/', label: 'キャラクター', en: 'Character' },
  { href: '/recruit/', label: '採用情報', en: 'Recruit' },
  { href: '/news/', label: 'お知らせ', en: 'News' },
]

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://fujiell.jp').replace(
  /\/$/,
  '',
)

/** 本番公開時のみ検索エンジンにインデックスさせる（プレビュー環境の誤登録を防ぐ） */
export const ALLOW_INDEXING = process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true'
