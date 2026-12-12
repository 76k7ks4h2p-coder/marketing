import Image from 'next/image'

import { BRANDS, type BrandPlace } from '@/content/brands'
import {
  JAPAN_MAP_DOTS,
  JAPAN_MAP_PLACES,
  JAPAN_MAP_VIEWBOX,
  SETOUCHI_INSET,
} from '@/content/japan-map'

/*
 * 取扱ブランドの産地 → 福山（フジエール）の地図。
 * ドットは 1 本の path（長さ 0 の線分 + 丸い線端）で描き、要素数を抑える。
 * 近い 3 か所（福山・岡山・香川）は瀬戸内の拡大図で見せる。
 * 親要素に .origin を付け、[data-origin-card] にカーソルを乗せると
 * 対応する [data-origin-target] が強調される（CSS の :has() のみ・JS なし）。
 */

const dotsPath = (dots: ReadonlyArray<readonly [number, number]>) =>
  dots.map(([x, y]) => `M${x} ${y}h0`).join('')

const MAIN_DOTS = dotsPath(JAPAN_MAP_DOTS)
const INSET_DOTS = dotsPath(SETOUCHI_INSET.dots)

type Pt = readonly [number, number]

/** 2 点を結ぶ弧（bend は弦の長さに対するふくらみの割合。正で進行方向の左側へ） */
function arc(from: Pt, to: Pt, bend: number) {
  const [x1, y1] = from
  const [x2, y2] = to
  const mx = (x1 + x2) / 2
  const my = (y1 + y2) / 2
  const dx = x2 - x1
  const dy = y2 - y1
  const cx = mx + dy * bend
  const cy = my - dx * bend
  return `M${x1} ${y1}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2} ${y2}`
}

const brandByPlace = Object.fromEntries(BRANDS.map((b) => [b.place, b])) as Record<
  Exclude<BrandPlace, 'fukuyama'>,
  (typeof BRANDS)[number]
>

const P = JAPAN_MAP_PLACES
const I = SETOUCHI_INSET.places
const B = SETOUCHI_INSET.bounds

function Pin({
  x,
  y,
  r,
  label,
  place,
}: {
  x: number
  y: number
  r: number
  label?: string
  place: string
}) {
  return (
    <g data-origin-target={place} className="origin-pin">
      <circle cx={x} cy={y} r={r} className="origin-pulse fill-pink-deep" />
      <circle cx={x} cy={y} r={r} className="fill-pink-deep stroke-paper" strokeWidth={r * 0.45} />
      {label ? <title>{label}</title> : null}
    </g>
  )
}

function Hub({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} className="origin-pulse fill-blue" />
      <circle cx={x} cy={y} r={r} className="fill-blue stroke-paper" strokeWidth={r * 0.4} />
      <circle cx={x} cy={y} r={r * 0.32} className="fill-paper" />
    </g>
  )
}

/** ラベル（背景付き）。anchor で文字の揃えを指定 */
function Label({
  x,
  y,
  text,
  sub,
  size,
  anchor = 'start',
  place,
  tone = 'pink',
}: {
  x: number
  y: number
  text: string
  sub?: string
  size: number
  anchor?: 'start' | 'end' | 'middle'
  place?: string
  tone?: 'pink' | 'blue'
}) {
  return (
    <g data-origin-target={place} className="origin-label" aria-hidden="true">
      <text
        x={x}
        y={y}
        textAnchor={anchor}
        fontSize={size}
        className={`font-maru font-bold ${tone === 'blue' ? 'fill-blue' : 'fill-ink'}`}
        paintOrder="stroke"
        stroke="var(--color-cream)"
        strokeWidth={size * 0.32}
        strokeLinejoin="round"
      >
        {text}
        {sub ? (
          <tspan x={x} dy="1.9em" fontSize="0.62em" className="fill-ink-2 font-sans font-medium">
            {sub}
          </tspan>
        ) : null}
      </text>
    </g>
  )
}

/**
 * 地図の右下（太平洋側の余白）に出る、ブランドの写真。
 * 一覧の項目にカーソル（キーボードのフォーカス）を合わせたものだけが現れる（CSS の :has() のみ）。
 */
function OriginPhotos() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-[-2%] bottom-[3%] hidden aspect-[4/3] w-[48%] [@media(hover:hover)]:block"
    >
      {BRANDS.map((b) => (
        <div key={b.id} data-origin-photo={b.place} className="origin-photo">
          <Image
            src={b.cover}
            alt=""
            fill
            sizes="(min-width: 1024px) 17rem, 40vw"
            className="object-cover"
          />
          <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-night/80 to-transparent px-4 pt-8 pb-3 text-cream">
            <span className="block font-display text-[0.7rem] tracking-[0.14em] uppercase opacity-80">
              {b.en}
            </span>
            <span className="block font-maru text-base font-bold">{b.name}</span>
          </span>
        </div>
      ))}
    </div>
  )
}

export function OriginMap({
  className = '',
  photos = false,
}: {
  className?: string
  /** 一覧にカーソルを合わせたブランドの写真を、地図の右下に出す */
  photos?: boolean
}) {
  const { width, height } = JAPAN_MAP_VIEWBOX
  const routes: { place: Exclude<BrandPlace, 'fukuyama'>; d: string }[] = [
    { place: 'miyazaki', d: arc(P.miyazaki, P.fukuyama, -0.28) },
    { place: 'onuma', d: arc(P.onuma, P.fukuyama, 0.18) },
    { place: 'okayama', d: arc(P.okayama, P.fukuyama, 0.3) },
    { place: 'kagawa', d: arc(P.kagawa, P.fukuyama, -0.3) },
  ]
  const insetRoutes = [
    { place: 'okayama', d: arc(I.okayama, I.fukuyama, 0.22) },
    { place: 'kagawa', d: arc(I.kagawa, I.fukuyama, -0.22) },
  ]
  const description = `${BRANDS.map((b) => `${b.origin}の${b.name}`).join('、')}を、広島県福山市のフジエールへ。`

  return (
    <figure className={`relative ${className}`}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`取扱ブランドの産地の地図。${description}`}
        className="origin-main h-auto w-full overflow-visible"
      >
        <path
          d={MAIN_DOTS}
          stroke="currentColor"
          strokeWidth={8.5}
          strokeLinecap="round"
          className="text-ink/16"
        />

        {/* 拡大図の範囲と引き出し線（広い画面のみ） */}
        <rect
          x={B.x - 6}
          y={B.y - 6}
          width={B.width + 12}
          height={B.height + 12}
          rx={14}
          fill="none"
          strokeWidth={2.5}
          strokeDasharray="6 7"
          className="stroke-ink/35"
        />
        <path
          d={`M${B.x + B.width / 2} ${B.y - 6}L${width * 0.2} ${height * 0.36}`}
          strokeWidth={2.5}
          strokeDasharray="6 7"
          className="stroke-ink/35 max-md:hidden"
        />

        {routes.map((r) => (
          <g key={r.place} data-origin-target={r.place} className="origin-route">
            <path
              d={r.d}
              fill="none"
              strokeWidth={9}
              strokeLinecap="round"
              className="stroke-pink/35"
            />
            <path
              d={r.d}
              fill="none"
              strokeWidth={4.5}
              strokeLinecap="round"
              strokeDasharray="1 13"
              className="origin-flow stroke-pink-deep"
            />
          </g>
        ))}

        <Pin x={P.miyazaki[0]} y={P.miyazaki[1]} r={13} place="miyazaki" label="宮崎県" />
        <Pin x={P.onuma[0]} y={P.onuma[1]} r={13} place="onuma" label="北海道" />
        <Pin x={P.okayama[0]} y={P.okayama[1]} r={6} place="okayama" />
        <Pin x={P.kagawa[0]} y={P.kagawa[1]} r={6} place="kagawa" />
        <Hub x={P.fukuyama[0]} y={P.fukuyama[1]} r={9} />

        <Label
          x={P.miyazaki[0] + 30}
          y={P.miyazaki[1] + 12}
          text={brandByPlace.miyazaki.name}
          sub={brandByPlace.miyazaki.origin}
          size={36}
          place="miyazaki"
        />
        <Label
          x={P.onuma[0] - 30}
          y={P.onuma[1] + 10}
          text={brandByPlace.onuma.name}
          sub={`${brandByPlace.onuma.origin}・大沼`}
          size={36}
          anchor="end"
          place="onuma"
        />
        <Label
          x={B.x - 20}
          y={B.y + B.height / 2 + 4}
          text="フジエール"
          sub="広島県福山市"
          size={36}
          anchor="end"
          tone="blue"
        />
      </svg>

      {photos ? <OriginPhotos /> : null}

      {/* 瀬戸内の拡大図 */}
      <figcaption className="sr-only">{description}</figcaption>
      <div className="mt-4 rounded-[1.5rem] bg-paper/90 p-3 shadow-[0_24px_60px_-30px_rgb(43_32_27/0.45)] ring-1 ring-line backdrop-blur md:absolute md:top-[1%] md:left-[-4%] md:mt-0 md:w-[42%] md:rounded-[1.75rem]">
        <p className="flex items-center justify-between px-2 pt-1 pb-2 text-[0.7rem] font-bold tracking-[0.12em] text-ink-2">
          <span>瀬戸内エリア 拡大</span>
          <span className="font-display text-xs font-normal tracking-[0.08em] italic">
            Setouchi
          </span>
        </p>
        <svg
          viewBox={`0 0 ${SETOUCHI_INSET.viewBox.width} ${SETOUCHI_INSET.viewBox.height}`}
          aria-hidden="true"
          className="h-auto w-full overflow-visible rounded-[1rem] bg-cream"
        >
          <path
            d={INSET_DOTS}
            stroke="currentColor"
            strokeWidth={5.2}
            strokeLinecap="round"
            className="text-ink/14"
          />
          {insetRoutes.map((r) => (
            <g key={r.place} data-origin-target={r.place} className="origin-route">
              <path
                d={r.d}
                fill="none"
                strokeWidth={7}
                strokeLinecap="round"
                className="stroke-pink/35"
              />
              <path
                d={r.d}
                fill="none"
                strokeWidth={3.5}
                strokeLinecap="round"
                strokeDasharray="1 13"
                className="origin-flow stroke-pink-deep"
              />
            </g>
          ))}
          <Pin x={I.okayama[0]} y={I.okayama[1]} r={8} place="okayama" />
          <Pin x={I.kagawa[0]} y={I.kagawa[1]} r={8} place="kagawa" />
          <Hub x={I.fukuyama[0]} y={I.fukuyama[1]} r={9} />
          <Label
            x={I.okayama[0] - 4}
            y={I.okayama[1] - 40}
            text={brandByPlace.okayama.name}
            sub={brandByPlace.okayama.origin}
            size={22}
            anchor="middle"
            place="okayama"
          />
          <Label
            x={I.kagawa[0] + 16}
            y={I.kagawa[1] + 34}
            text={brandByPlace.kagawa.name}
            sub={brandByPlace.kagawa.origin}
            size={22}
            place="kagawa"
          />
          <Label
            x={I.fukuyama[0]}
            y={I.fukuyama[1] + 36}
            text="フジエール"
            sub="福山市神辺町"
            size={22}
            anchor="middle"
            tone="blue"
          />
        </svg>
      </div>
    </figure>
  )
}
