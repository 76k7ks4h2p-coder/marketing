'use client'

import Image from 'next/image'
import { Fragment, useId, useRef, useState } from 'react'

import { ArrowIcon, CheckIcon, RotateIcon } from '@/components/ui/icons'
import { HYGIENE_STEPS } from '@/content/facility'

/* 各工程の小さなアイコン（装飾） */
const ICONS = [
  // 靴底消毒
  <svg key="shoe" viewBox="0 0 32 32" fill="none" aria-hidden="true" className="size-full">
    <path
      d="M5 21.5V12l6 1.5c1.5 3 4.5 4.5 8 4.5h4.5a3.5 3.5 0 0 1 3.5 3.5V23H5z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path d="M4 27h24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <circle cx="9" cy="6" r="1.5" fill="currentColor" />
    <circle cx="15" cy="4" r="1" fill="currentColor" />
    <circle cx="20" cy="8" r="1.5" fill="currentColor" />
  </svg>,
  // 手洗い
  <svg key="hand" viewBox="0 0 32 32" fill="none" aria-hidden="true" className="size-full">
    <path
      d="M10 28v-7l-3.5-4.5a1.8 1.8 0 0 1 2.8-2.2L12 17V7.5a1.7 1.7 0 0 1 3.4 0V15m0-6.5a1.7 1.7 0 0 1 3.4 0V15m0-5a1.7 1.7 0 0 1 3.4 0V16m0-3a1.7 1.7 0 0 1 3.4 0v8c0 3.5-2 7-6 7"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M5 5c0 1.5 1 2.5 1 3.5a1 1 0 0 1-2 0C4 7.5 5 6.5 5 5Z" fill="currentColor" />
  </svg>,
  // エアーシャワー
  <svg key="air" viewBox="0 0 32 32" fill="none" aria-hidden="true" className="size-full">
    <path
      d="M4 11h15a4 4 0 1 0-4-4M4 17h21a4 4 0 1 1-4 4M4 23h10"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>,
  // 作業場へ
  <svg key="door" viewBox="0 0 32 32" fill="none" aria-hidden="true" className="size-full">
    <path d="M8 28V5h16v23" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <path d="M4 28h24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <circle cx="19.5" cy="17" r="1.5" fill="currentColor" />
  </svg>,
]

export function HygieneSimulator() {
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)
  const id = useId()
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const last = HYGIENE_STEPS.length - 1
  const current = HYGIENE_STEPS[step]

  const select = (i: number, focus = false) => {
    setStep(i)
    setDone(false)
    if (focus) tabs.current[i]?.focus()
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowRight: Math.min(last, step + 1),
      ArrowDown: Math.min(last, step + 1),
      ArrowLeft: Math.max(0, step - 1),
      ArrowUp: Math.max(0, step - 1),
      Home: 0,
      End: last,
    }
    if (e.key in keys) {
      e.preventDefault()
      select(keys[e.key], true)
    }
  }

  const next = () => {
    if (step < last) setStep(step + 1)
    else setDone(true)
  }

  return (
    <div className="grid overflow-clip rounded-[2rem] bg-paper shadow-[0_40px_80px_-50px_rgb(43_32_27/0.45)] ring-1 ring-line lg:grid-cols-[1.15fr_1fr]">
      {/* 写真 */}
      <div className="relative aspect-[4/3] bg-cream-2 lg:aspect-auto lg:min-h-[32rem]">
        {HYGIENE_STEPS.map((s, i) => (
          <Image
            key={s.title}
            src={s.photo.src}
            alt={i === step ? s.photo.alt : ''}
            aria-hidden={i === step ? undefined : true}
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            className={`object-cover transition-[opacity,scale] duration-700 ease-out-expo ${
              i === step ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
            }`}
          />
        ))}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-night/60 to-transparent"
        />
        <p
          aria-hidden="true"
          className="absolute bottom-5 left-6 font-display text-sm tracking-[0.16em] text-cream uppercase"
        >
          Step {step + 1} / {HYGIENE_STEPS.length}
        </p>
        {/* 入室完了のスタンプ */}
        <div
          aria-hidden="true"
          className={`absolute top-6 right-6 grid size-28 rotate-[-12deg] place-items-center rounded-full border-4 border-blue bg-paper/90 text-center font-maru leading-tight font-black text-blue transition-[opacity,scale] duration-500 ease-spring md:size-32 ${
            done ? 'scale-100 opacity-100' : 'pointer-events-none scale-150 opacity-0'
          }`}
        >
          <span>
            <span className="block text-2xl md:text-3xl">入室</span>
            <span className="block text-sm tracking-[0.2em]">O K</span>
          </span>
        </div>
      </div>

      {/* 手順 */}
      <div className="flex flex-col p-6 sm:p-8 lg:p-10">
        <div
          role="tablist"
          aria-label="作業場に入るまでの手順"
          aria-orientation="horizontal"
          className="grid grid-cols-4 gap-2"
          onKeyDown={onKeyDown}
        >
          {HYGIENE_STEPS.map((s, i) => {
            const selected = i === step
            const passed = i < step || done
            return (
              <button
                key={s.title}
                ref={(el) => {
                  tabs.current[i] = el
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${i}`}
                aria-selected={selected}
                aria-controls={`${id}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(i)}
                className={`group flex flex-col items-center gap-2 rounded-2xl px-1 py-3 text-center transition duration-300 ${
                  selected ? 'bg-blue text-white' : 'text-ink-2 hover:bg-cream-2'
                }`}
              >
                <span
                  className={`relative grid size-10 place-items-center rounded-full p-2 transition ${
                    selected ? 'bg-white/15' : passed ? 'bg-blue-soft text-blue' : 'bg-cream-2'
                  }`}
                >
                  {ICONS[i]}
                  {passed && !selected ? (
                    <span className="absolute -top-1 -right-1 grid size-4 place-items-center rounded-full bg-blue text-white">
                      <CheckIcon className="size-3" />
                    </span>
                  ) : null}
                </span>
                <span className="text-[0.7rem] leading-tight font-bold tracking-[0.04em] [overflow-wrap:anywhere] [word-break:keep-all] sm:text-xs">
                  {(s.tab ?? [s.title]).map((part, k) => (
                    <Fragment key={k}>
                      {k > 0 ? <wbr /> : null}
                      {part}
                    </Fragment>
                  ))}
                </span>
              </button>
            )
          })}
        </div>

        <div
          role="tabpanel"
          id={`${id}-panel`}
          aria-labelledby={`${id}-tab-${step}`}
          className="mt-8 flex-1"
        >
          <p
            aria-hidden="true"
            className="font-display text-6xl leading-none text-pink-deep italic"
          >
            {String(step + 1).padStart(2, '0')}
          </p>
          <h3 className="mt-3 text-2xl">{current.title}</h3>
          <p className="mt-3 text-ink-2">{current.body}</p>
          <p
            role="status"
            className={`mt-5 flex items-center gap-2 font-bold text-blue transition-opacity ${done ? 'opacity-100' : 'opacity-0'}`}
          >
            {done ? (
              <>
                <CheckIcon className="size-5" />
                入室準備が完了しました。これで作業場に入れます。
              </>
            ) : null}
          </p>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4">
          <div className="h-1.5 flex-1 overflow-clip rounded-full bg-cream-2" aria-hidden="true">
            <div
              className="h-full rounded-full bg-blue transition-[width] duration-500 ease-out-expo"
              style={{
                width: `${((done ? HYGIENE_STEPS.length : step + 1) / HYGIENE_STEPS.length) * 100}%`,
              }}
            />
          </div>
          {done ? (
            <button
              type="button"
              onClick={() => select(0)}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/20 px-6 font-bold tracking-[0.06em] transition hover:border-ink/60"
            >
              <RotateIcon className="size-4" />
              もう一度
            </button>
          ) : (
            <button
              type="button"
              onClick={next}
              className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-bold tracking-[0.06em] text-cream transition hover:bg-night-3"
            >
              {step < last ? '次の手順へ' : '入室する'}
              <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
