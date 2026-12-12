'use client'

import { useRef, useState } from 'react'

import { MascotTurntable, type TurntableHandle } from './mascot-turntable'

/**
 * 「ぎゅっ」とできるマスコット。押す（タップ・Enter キー・下のボタン）と、つぶれて弾み、回数が増える。
 * ドラッグすれば、いつもどおり 360° 回せる。
 */
export function MascotSqueeze({ name, className = '' }: { name: string; className?: string }) {
  const ref = useRef<TurntableHandle>(null)
  const [count, setCount] = useState(0)

  return (
    <div className={className}>
      <MascotTurntable
        ref={ref}
        autoRotate
        squeezable
        onSqueeze={() => setCount((c) => c + 1)}
        label={`公式マスコット「${name}」（押すと、ぎゅっとできます）`}
        hint="押して、ぎゅっ。ドラッグで回る"
        cursorLabel="ぎゅっ|押す・回す"
        sizes="(min-width: 768px) 24rem, 78vw"
        className="relative"
      />
      <div className="relative mt-8 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => ref.current?.squeeze()}
          className="rounded-full bg-paper px-5 py-2.5 text-sm font-bold tracking-[0.06em] text-pink-deep ring-1 ring-pink/60 transition hover:bg-pink-deep hover:text-cream active:scale-95"
        >
          ぎゅっとする
        </button>
        <p
          className="tnum min-w-[7.5rem] font-display text-lg text-ink-2 italic"
          aria-live="polite"
        >
          {count > 0 ? (
            <>
              <span className="font-maru text-sm font-bold not-italic">ぎゅっ</span> ×{' '}
              <span className="text-2xl text-pink-deep">{count}</span>
            </>
          ) : (
            <span className="font-maru text-sm font-bold text-ink-3 not-italic">まだ 0 回</span>
          )}
        </p>
      </div>
    </div>
  )
}
