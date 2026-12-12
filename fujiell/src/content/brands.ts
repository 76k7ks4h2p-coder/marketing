import type { StaticImageData } from 'next/image'

import kiyomaroBanner from '@/assets/brands/kiyomaro-banner.png'
import kiyomaroBeef from '@/assets/brands/kiyomaro-beef.png'
import kiyomaroLogo from '@/assets/brands/kiyomaro-logo.png'
import miyazakiBanner from '@/assets/brands/miyazaki-banner.png'
import miyazakiBeef from '@/assets/brands/miyazaki-beef.jpg'
import miyazakiCattle from '@/assets/brands/miyazaki-cattle.png'
import miyazakiLogo from '@/assets/brands/miyazaki-logo-white.svg'
import oliveBeef from '@/assets/brands/olive-beef.png'
import oliveLogo from '@/assets/brands/olive-logo-white.png'
import onumaLogo from '@/assets/brands/onuma-logo-white.png'
import onumaBanner from '@/assets/brands/onuma-banner.png'
import onumaPack from '@/assets/brands/onuma-pack.png'
import steakMeal from '@/assets/brands/steak-meal.png'

import { JAPAN_MAP_PLACES } from './japan-map'

export type BrandPlace = keyof typeof JAPAN_MAP_PLACES

export type Brand = {
  /** URL のハッシュ（現行サイトの /brand/#brand-01 などに合わせる） */
  id: string
  name: string
  kana: string
  en: string
  origin: string
  place: Exclude<BrandPlace, 'fukuyama'>
  catch: string
  /** 現行サイト掲載の紹介文 */
  story: string[]
  logo: StaticImageData
  logoAlt: string
  /** 一覧カードに使う写真 */
  cover: StaticImageData
  coverAlt: string
  gallery: { src: StaticImageData; alt: string; contain?: boolean }[]
  /** ロゴを載せる背景色（ブランドの印象に合わせた色） */
  tone: string
}

export const BRANDS: readonly Brand[] = [
  {
    id: 'brand-01',
    name: '宮崎牛',
    kana: 'みやざきぎゅう',
    en: 'Miyazaki Beef',
    origin: '宮崎県',
    place: 'miyazaki',
    catch: '宮崎県で生産肥育された、黒毛和種のブランド牛。',
    story: [
      '宮崎県内で生産肥育された黒毛和種で、（公社）日本食肉格付協会による格付において肉質等級が４等級以上のもので、県内種雄牛、もしくは家畜改良のため指定された種雄牛を一代祖にもつもの。',
      'なお、「宮崎牛（ミヤザキギュウ）」については、地域団体商標ならびに地理的表示法に基づく特定農林水産物として登録されています。',
    ],
    logo: miyazakiLogo,
    logoAlt: '宮崎牛 ロゴ',
    cover: miyazakiBeef,
    coverAlt: '宮崎牛のシールが貼られた、霜降りの美しい牛肉',
    gallery: [
      { src: miyazakiBanner, alt: '宮崎牛 「うまい肉には、ドラマがある」バナー', contain: true },
      { src: miyazakiCattle, alt: '牧草地に立つ黒毛和牛', contain: true },
    ],
    tone: '#6e1d22',
  },
  {
    id: 'brand-02',
    name: 'オリーブ牛',
    kana: 'おりーぶぎゅう',
    en: 'Olive-fed Wagyu Beef',
    origin: '香川県',
    place: 'kagawa',
    catch: 'オリーブ搾り果実を与えて育てた、香川県のプレミアム黒毛和牛。',
    story: [
      '五感を呼び覚ます、しあわせのストーリー。',
      '日本のオリーブ栽培発祥の地であり、100年を超えた歴史を誇る、香川県・小豆島のオリーブ。瀬戸内の温暖な気候風土のなかで、古くから育まれてきた讃岐牛。２つの歴史が融合し、香川県だからこそ成し得たプレミアム黒毛和牛。県木・オリーブ搾り果実を与え育て上げた讃岐牛、それが「オリーブ牛」です。',
    ],
    logo: oliveLogo,
    logoAlt: 'SANUKI オリーブ牛 Olive-fed Wagyu Beef ロゴ',
    cover: oliveBeef,
    coverAlt: 'オリーブの枝に囲まれたオリーブ牛のステーキ肉',
    gallery: [],
    tone: '#4d6a2c',
  },
  {
    id: 'brand-03',
    name: '清麻呂',
    kana: 'きよまろ',
    en: 'Kiyomaro',
    origin: '岡山県',
    place: 'okayama',
    catch: '岡山市場発、お手頃価格の霜降り F1（交雑種）牛肉。',
    story: [
      '岡山市場発F1牛肉。',
      'はれの国おかやまは、古くから畜産が盛んな地域。澄み切った空気、肥沃な大地、中国山地からの豊かな清流。そして先人たちの「こころざし」…おかやまが生んだ偉人、和気清麻呂公にちなんだ清潔で、新鮮な「清麻呂」です。',
    ],
    logo: kiyomaroLogo,
    logoAlt: 'お手頃価格の霜降り牛 清麻呂 ロゴ',
    cover: kiyomaroBeef,
    coverAlt: 'サシの入った清麻呂の牛肉ブロック',
    gallery: [{ src: kiyomaroBanner, alt: '清麻呂 岡山市場発F1（交雑種）牛肉 バナー' }],
    tone: '#2b201b',
  },
  {
    id: 'brand-04',
    name: 'はこだて大沼牛',
    kana: 'はこだておおぬまぎゅう',
    en: 'Hakodate Onuma Beef',
    origin: '北海道',
    place: 'onuma',
    catch: '大沼の湖畔に広がる豊かな自然に育まれた、やわらかな肉質と上品な味わい。',
    story: [
      'はこだて大沼牛の里。',
      '安全で安心できる、おいしい牛肉を安定してお届けするために・・・私たちは、こだわりを持った “おいしい牛肉づくり”に取り組んでいます！',
    ],
    logo: onumaLogo,
    logoAlt: 'はこだて大沼牛 HAKODATE OONUMA ロゴ',
    cover: onumaPack,
    coverAlt: 'トレーに並んだ、はこだて大沼牛のスライス肉',
    gallery: [
      {
        src: onumaBanner,
        alt: 'はこだて大沼牛 「大沼の湖畔に広がる豊かな自然に育まれた、やわらかな肉質と上品な味わい。」バナー',
        contain: true,
      },
      { src: steakMeal, alt: 'レモンバターを添えて焼き上げたステーキ' },
    ],
    tone: '#1d4f7a',
  },
]
