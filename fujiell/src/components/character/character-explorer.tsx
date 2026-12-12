'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'

import {
  describeAngle,
  MascotTurntable,
  type TurntableHandle,
} from '@/components/mascot/mascot-turntable'
import { MASCOT } from '@/content/site'

const ANGLES = [0, 45, 90, 135, 180, 225, 270, 315] as const

const mod = (n: number) => ((n % 360) + 360) % 360

type Callout = {
  id: string
  title: string
  body: string
  /** 表示する角度の範囲 */
  visible: (a: number) => boolean
  /** 指し示す点（ステージに対する %） */
  point: (a: number) => [number, number]
  /** ラベルの位置（ステージに対する %） */
  box: (a: number) => { left?: string; right?: string; top: string }
}

/* 位置は 360° 素材のコマ（正面・90°・180°・270°）で実測した値 */
const CALLOUTS: Callout[] = [
  {
    id: 'badge',
    title: '胸のバッジ',
    body: '「フジ・エール 1946」。創業の年が入っています。',
    visible: (a) => a <= 35 || a >= 325,
    point: () => [61, 61],
    box: () => ({ left: '84%', top: '44%' }),
  },
  {
    id: 'marble',
    title: '霜降りもよう',
    body: '全身の毛並みは、クリームとピンクの霜降りもよう。',
    visible: (a) => (a >= 60 && a <= 120) || (a >= 240 && a <= 300),
    point: (a) => (a < 180 ? [40, 38] : [60, 38]),
    box: (a) => (a < 180 ? { right: '86%', top: '18%' } : { left: '86%', top: '18%' }),
  },
  {
    id: 'tail',
    title: 'ぽんぽんしっぽ',
    body: 'まんまるで、ふわふわのしっぽ。',
    visible: (a) => a >= 150 && a <= 210,
    point: () => [46, 77],
    box: () => ({ right: '84%', top: '66%' }),
  },
]

export function CharacterExplorer() {
  const turntable = useRef<TurntableHandle>(null)
  const [angle, setAngle] = useState(0)
  const a = mod(angle)
  const here = describeAngle(a)
  const active = CALLOUTS.find((c) => c.visible(a))

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-16">
      <div className="relative mx-auto w-full max-w-[26rem] lg:max-w-[30rem]">
        <div
          aria-hidden="true"
          className="absolute inset-x-[-12%] top-[6%] bottom-[2%] rounded-full bg-[radial-gradient(closest-side,var(--color-pink-soft),transparent)]"
        />
        <MascotTurntable
          ref={turntable}
          autoRotate
          label={`${MASCOT.name}の 360° モデル`}
          onAngleChange={setAngle}
          sizes="(min-width: 1024px) 30rem, 90vw"
          className="relative"
        />

        {/* 角度に合わせて出てくる注釈（広い画面のみ。狭い画面では下に文章で表示） */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 125.2"
          className="pointer-events-none absolute inset-x-0 top-0 hidden aspect-[511/640] w-full overflow-visible md:block"
        >
          {CALLOUTS.map((c) => {
            const [x, y] = c.point(a)
            const box = c.box(a)
            const bx = box.left ? parseFloat(box.left) - 2 : 100 - parseFloat(box.right ?? '0') + 2
            const by = (parseFloat(box.top) + 4) * 1.252
            const on = c === active
            return (
              <g
                key={c.id}
                className={`transition-opacity duration-500 ${on ? 'opacity-100' : 'opacity-0'}`}
              >
                <path
                  d={`M${x} ${y * 1.252}L${bx} ${by}`}
                  className="stroke-ink/50"
                  strokeWidth={0.35}
                  strokeDasharray="1 1"
                  fill="none"
                />
                <circle
                  cx={x}
                  cy={y * 1.252}
                  r={1.6}
                  className="fill-pink-deep stroke-paper"
                  strokeWidth={0.6}
                />
              </g>
            )
          })}
        </svg>
        {CALLOUTS.map((c) => {
          const on = c === active
          return (
            <div
              key={c.id}
              aria-hidden="true"
              style={c.box(a)}
              className={`absolute hidden w-44 rounded-2xl bg-paper/95 p-4 shadow-[0_18px_40px_-22px_rgb(43_32_27/0.5)] ring-1 ring-line backdrop-blur transition-[opacity,translate] duration-500 ease-out-expo md:block xl:w-52 ${
                on ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'
              }`}
            >
              <p className="font-maru text-sm font-bold text-pink-deep">{c.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-ink-2">{c.body}</p>
            </div>
          )
        })}
      </div>

      <div>
        <p className="text-sm font-bold tracking-[0.12em] text-ink-2">
          いまの向き：
          <span className="text-pink-deep">{here}</span>
        </p>
        <p className="mt-2 min-h-[3.5rem] text-ink-2 md:sr-only">
          {active ? (
            <>
              <span className="font-bold text-ink">{active.title}</span> — {active.body}
            </>
          ) : null}
        </p>

        <h2 className="sr-only">向きを選んで回す</h2>
        <ul className="mt-6 grid grid-cols-4 gap-2.5 sm:gap-3">
          {ANGLES.map((deg) => {
            const label = describeAngle(deg)
            const current = here === label
            return (
              <li key={deg}>
                <button
                  type="button"
                  onClick={() => turntable.current?.rotateTo(deg)}
                  aria-pressed={current}
                  className={`group flex w-full flex-col items-center gap-1 rounded-2xl p-2 pb-2.5 transition duration-300 ${
                    current
                      ? 'bg-pink-soft ring-2 ring-pink-deep'
                      : 'bg-paper ring-1 ring-line hover:-translate-y-0.5 hover:ring-ink/30'
                  }`}
                >
                  <Image
                    src={`/mascot/turntable/webp/${String(deg / 5).padStart(2, '0')}.webp`}
                    alt=""
                    width={511}
                    height={640}
                    sizes="96px"
                    className="h-auto w-full max-w-20"
                  />
                  <span className="text-[0.68rem] leading-tight font-bold tracking-[0.02em] [overflow-wrap:anywhere] [word-break:keep-all] sm:text-xs">
                    {label}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
        <p className="mt-4 text-xs text-ink-3">
          ボタンを押すとその向きまで回ります。キャラクターを直接ドラッグしても回せます。
        </p>
      </div>
    </div>
  )
}
