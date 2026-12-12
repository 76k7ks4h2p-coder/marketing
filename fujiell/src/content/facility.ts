import type { StaticImageData } from 'next/image'

import airShower from '@/assets/facility/air-shower.jpg'
import boilTank from '@/assets/facility/boil-tank.jpg'
import controlPanel from '@/assets/facility/control-panel.jpg'
import cutRoom from '@/assets/facility/cut-room.jpg'
import dockShelter from '@/assets/facility/dock-shelter.jpg'
import handWashing from '@/assets/facility/hand-washing.jpg'
import processingRoom from '@/assets/facility/processing-room.jpg'
import rFloor from '@/assets/facility/r-floor.jpg'
import rollerMachine from '@/assets/facility/roller-machine.jpg'
import shippingRoom from '@/assets/facility/shipping-room.jpg'
import shippingTrucks from '@/assets/facility/shipping-trucks.jpg'
import shoeDisinfection from '@/assets/facility/shoe-disinfection.jpg'
import vacuumPacker from '@/assets/facility/vacuum-packer.jpg'
import ventilation from '@/assets/facility/ventilation.jpg'
import weighing from '@/assets/facility/weighing.jpg'
import cutting from '@/assets/photos/cutting.jpg'
import packing from '@/assets/photos/packing.jpg'

type Photo = { src: StaticImageData; alt: string }

/** 設備紹介の 4 分野（文章は現行サイト「設備紹介」ページの記載どおり） */
export const FACILITY_AREAS: readonly {
  id: string
  en: string
  title: string
  body: string
  photos: Photo[]
}[] = [
  {
    id: 'temperature',
    en: 'Temperature',
    title: '温度管理',
    body: '複数の空調設備を一元管理、ロスナイで室内の空気を循環し、新鮮な空気をとり入れてます。これにより、快適な室内環境を維持するとともに、空調設備の運転状況を効率的に把握し、運転コストの削減やトラブル対応の迅速化が可能となります。ドックシェルターで出荷の際も外気をシャットアウトし、出荷室から冷蔵車へ搬入します。',
    photos: [
      { src: controlPanel, alt: '空調設備を一元管理する制御盤' },
      { src: ventilation, alt: '天井に設置された換気口（ロスナイ）' },
      { src: dockShelter, alt: '出荷口のドックシェルター' },
    ],
  },
  {
    id: 'factory',
    en: 'Factory',
    title: '工場内',
    body: '工場内では、カット室・真空包装機・高温ボイル滅菌処理・冷却・アウトパック・加工室・計量室、各工程に別れて作業を行います。',
    photos: [
      { src: cutRoom, alt: 'スライサーやバンドソーが並ぶカット室' },
      { src: vacuumPacker, alt: '真空包装機' },
      { src: processingRoom, alt: 'ステンレスの作業台が置かれた加工室' },
      { src: boilTank, alt: '工場内のステンレス製設備' },
      { src: rollerMachine, alt: 'ローラーコンベアを備えた工場内の設備' },
      { src: weighing, alt: '計量器とラベルプリンターが並ぶ計量スペース' },
    ],
  },
  {
    id: 'shipping',
    en: 'Shipping',
    title: '出荷',
    body: 'ドックシェルターで出荷の直前まで外気をシャットアウトし、出荷室から冷蔵車へ搬入します。',
    photos: [
      { src: shippingTrucks, alt: 'ドックシェルターに横付けされた冷蔵車' },
      { src: shippingRoom, alt: '出荷室とドックシェルターの扉' },
    ],
  },
  {
    id: 'hygiene',
    en: 'Hygiene',
    title: '衛生管理',
    body: '衛生管理では、靴底消毒・手洗場・エアーシャワー・アール土間で衛生の管理をしっかり行っております。',
    photos: [
      { src: shoeDisinfection, alt: '靴底消毒槽' },
      { src: handWashing, alt: '作業着で手洗いをするスタッフ' },
      { src: airShower, alt: 'エアーシャワー室に入るスタッフ' },
      { src: rFloor, alt: '床と壁の境目を曲面にしたアール土間' },
    ],
  },
]

/** トップページ「安心が届くまで」の工程。写真と工程の対応は掲載前に社内確認を推奨。 */
export const JOURNEY_STEPS: readonly {
  en: string
  title: string
  body: string
  photo: Photo
}[] = [
  {
    en: 'Temperature',
    title: '温度管理',
    body: '複数の空調設備を一元管理。ロスナイで室内の空気を循環させ、新鮮な空気を取り入れています。',
    photo: { src: controlPanel, alt: '空調設備を一元管理する制御盤' },
  },
  {
    en: 'Hygiene',
    title: '入室・衛生管理',
    body: '靴底消毒、手洗い、エアーシャワーを経て作業場へ。床と壁の境目はアール土間で、汚れをためません。',
    photo: { src: airShower, alt: 'エアーシャワー室に入るスタッフ' },
  },
  {
    en: 'Cut',
    title: 'カット',
    body: '専用のカット室で、ひとつひとつ丁寧に切り分けます。',
    photo: { src: cutting, alt: '牛肉の大きなブロックを切り分けるスタッフ' },
  },
  {
    en: 'Vacuum Pack',
    title: '真空包装',
    body: '真空包装機で、おいしさと鮮度をしっかり閉じ込めます。',
    photo: { src: packing, alt: '真空包装機で牛肉を包装するスタッフ' },
  },
  {
    en: 'Boil & Cool',
    title: '高温ボイル滅菌・冷却',
    body: '高温ボイル滅菌処理と冷却の工程を経て、品質を保ちます。',
    photo: { src: boilTank, alt: '工場内のステンレス製設備' },
  },
  {
    en: 'Weigh & Pack',
    title: '計量・アウトパック',
    body: '計量室で重さを量り、出荷の準備を整えます。',
    photo: { src: weighing, alt: '計量器とラベルプリンターが並ぶ計量スペース' },
  },
  {
    en: 'Shipping',
    title: '出荷',
    body: 'ドックシェルターで出荷の直前まで外気をシャットアウトし、出荷室から冷蔵車へ。',
    photo: { src: shippingTrucks, alt: 'ドックシェルターに横付けされた冷蔵車' },
  },
]

/** 設備ページ「入室シミュレーション」の手順 */
export const HYGIENE_STEPS: readonly {
  title: string
  /** タブ用の表記。狭い画面では区切りの位置でだけ改行する */
  tab?: readonly string[]
  body: string
  photo: Photo
}[] = [
  {
    title: '靴底消毒',
    body: '作業場に入る前に、まずは靴底を消毒。外から菌を持ち込まない、最初の関門です。',
    photo: { src: shoeDisinfection, alt: '靴底消毒槽に立つスタッフの足元' },
  },
  {
    title: '手洗い',
    body: '専用の手洗場で、指先から手首までしっかり洗浄します。',
    photo: { src: handWashing, alt: '作業着で手洗いをするスタッフ' },
  },
  {
    title: 'エアーシャワー',
    tab: ['エアー', 'シャワー'],
    body: '全身に風を当てて、作業着についたホコリやごみを吹き飛ばします。',
    photo: { src: airShower, alt: 'エアーシャワー室に入るスタッフ' },
  },
  {
    title: '作業場へ',
    body: '床と壁の境目を曲面にした「アール土間」の作業場へ。汚れがたまりにくく、清掃しやすい構造です。',
    photo: { src: rFloor, alt: '床と壁の境目を曲面にしたアール土間' },
  },
]
