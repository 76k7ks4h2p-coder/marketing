'use client'

import { useState } from 'react'

import { PinIcon } from '@/components/ui/icons'
import { COMPANY } from '@/content/site'

/**
 * Google マップの埋め込み。ボタンを押すまで読み込まない
 * （ページを軽く保ち、Google への通信も利用者が選んだときだけにする）。
 */
export function MapEmbed() {
  const [open, setOpen] = useState(false)

  if (open) {
    return (
      <iframe
        title={`${COMPANY.name}の地図（Google マップ）`}
        src={COMPANY.mapEmbedUrl}
        className="aspect-[4/3] w-full rounded-[1.5rem] border-0 bg-cream-2 md:aspect-[16/10]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    )
  }

  return (
    <div className="relative grid aspect-[4/3] place-items-center overflow-clip rounded-[1.5rem] bg-cream-2 md:aspect-[16/10]">
      {/* 地図風の背景（装飾） */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 size-full text-ink/10"
        viewBox="0 0 400 250"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M-10 170C60 150 90 190 160 160s120-70 250-40M40 -10c20 80 10 160 60 270M260 -10c-30 90 10 170-20 270M-10 70c100 10 180-20 420 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M-10 110c90 0 160 40 420 10M180 -10c10 90 40 170 20 270"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
      <div className="relative flex flex-col items-center gap-4 px-6 text-center">
        <span className="grid size-14 place-items-center rounded-full bg-blue text-white shadow-[0_12px_30px_-12px_rgb(0_94_194/0.9)]">
          <PinIcon className="size-7" />
        </span>
        <p className="text-sm text-ink-2">
          〒{COMPANY.postalCode}
          <br />
          {COMPANY.address}
        </p>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-bold tracking-[0.06em] text-cream transition hover:bg-night-3"
        >
          地図を表示する
        </button>
        <p className="text-[0.7rem] text-ink-3">表示すると Google マップを読み込みます</p>
      </div>
    </div>
  )
}
