/** 沿革（現行サイト「会社紹介」ページの記載どおり） */
export type HistoryEvent = {
  year: number
  month: number
  title: string
  /** 品質・衛生に関する出来事（設備ページでも使う） */
  quality?: boolean
}

export const HISTORY: readonly HistoryEvent[] = [
  { year: 1946, month: 4, title: '畜産の売買から事業を興す' },
  { year: 1970, month: 7, title: '工場新築 / 牛肉の卸売業に変更' },
  { year: 1983, month: 6, title: '花岡畜産株式会社設立' },
  { year: 1991, month: 4, title: '先代より 代表取締役 継承' },
  { year: 1992, month: 9, title: '株式会社フジエール 社名変更' },
  { year: 2003, month: 6, title: '中小企業経営革新支援法承認' },
  {
    year: 2003,
    month: 7,
    title: '品質保証体制の整備 工場増改築 / HACCP対応様式への職場環境改善',
    quality: true,
  },
  {
    year: 2008,
    month: 5,
    title: '福山食品衛生協会より食品衛生優良施設として表彰される',
    quality: true,
  },
  { year: 2013, month: 11, title: '本社近くに冷蔵庫を新築' },
  {
    year: 2015,
    month: 5,
    title: '広島県食品衛生協会より食品衛生優良施設として表彰される',
    quality: true,
  },
  { year: 2017, month: 7, title: '広島HACCP食品自主衛生管理の認証', quality: true },
]
