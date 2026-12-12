'use client'

import Image from 'next/image'
import { type Ref, useEffect, useImperativeHandle, useRef, useState } from 'react'

import poster from '@/assets/mascot/turntable-poster.png'
import { RotateIcon } from '@/components/ui/icons'

/** 360° 素材：公式ターンテーブル動画から 5° 刻みで 72 コマを書き出し、背景を透過したもの */
const FRAME_COUNT = 72
const STEP_DEG = 360 / FRAME_COUNT
const FRAME_W = 511
const FRAME_H = 640

/** 粗い角度から順に読み込み、少ないコマ数でもすぐに回せるようにする（90° → 30° → 15° → 5°） */
const LOAD_ORDER = (() => {
  const order: number[] = []
  for (const step of [18, 6, 3, 1]) {
    for (let i = 0; i < FRAME_COUNT; i += step) if (!order.includes(i)) order.push(i)
  }
  return order
})()

const AVIF_PROBE =
  'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAAIQAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAAAQAAAAEAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAAKW1kYXQSAAoIGAAGiAhoNCAyExlHh4Yhh5555oAAAJBAyRxgimo='

let formatPromise: Promise<'avif' | 'webp'> | null = null
function detectFormat() {
  formatPromise ??= new Promise((resolve) => {
    const img = new window.Image()
    img.onload = () => resolve(img.width > 0 ? 'avif' : 'webp')
    img.onerror = () => resolve('webp')
    img.src = AVIF_PROBE
  })
  return formatPromise
}

const mod = (n: number, m: number) => ((n % m) + m) % m

/** 角度（0 = 正面）を読み上げ用の言葉にする */
export function describeAngle(deg: number) {
  const a = mod(deg, 360)
  if (a < 22.5 || a >= 337.5) return '正面'
  if (a < 67.5) return '右斜め前'
  if (a < 112.5) return '右側面'
  if (a < 157.5) return '右斜め後ろ'
  if (a < 202.5) return '背面'
  if (a < 247.5) return '左斜め後ろ'
  if (a < 292.5) return '左側面'
  return '左斜め前'
}

/** 外から操作するためのハンドル（例：角度ボタンで指定の向きへ回す） */
export type TurntableHandle = {
  /** 指定した角度（0 = 正面）へ、近い方向回りでくるっと回る */
  rotateTo: (deg: number) => void
}

type Props = {
  ref?: Ref<TurntableHandle>
  className?: string
  /** 読み込み優先（ファーストビューで使う場合） */
  priority?: boolean
  /** 何もしていない間、ゆっくり回り続ける */
  autoRotate?: boolean
  /** カーソルの方へ少し振り向く（マウス操作の端末のみ） */
  followPointer?: boolean
  /** 指定した要素のスクロール量に合わせて回る（例：ヒーローを過ぎる間に 180°） */
  scrollTargetId?: string
  scrollDegrees?: number
  /** 「ドラッグで回してね」の案内を出す */
  showHint?: boolean
  /** 角度が変わったとき（表示コマが変わったとき）に呼ばれる */
  onAngleChange?: (deg: number) => void
  /** 画像の代替テキストに使う名前 */
  label: string
  sizes?: string
}

export function MascotTurntable({
  ref,
  className = '',
  priority = false,
  autoRotate = false,
  followPointer = false,
  scrollTargetId,
  scrollDegrees = 180,
  showHint = true,
  onAngleChange,
  label,
  sizes = '(min-width: 1024px) 40vw, 80vw',
}: Props) {
  const stageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [canvasReady, setCanvasReady] = useState(false)
  const [interacted, setInteracted] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [valueNow, setValueNow] = useState(0)

  // 毎フレーム変わる値は ref に持ち、再レンダリングを起こさない
  const s = useRef({
    frames: new Array<CanvasImageSource | null>(FRAME_COUNT).fill(null),
    base: 0, // ドラッグ・キー操作・自動回転で積み上がる角度
    velocity: 0, // 慣性（deg/ms）
    look: 0, // カーソル追従の現在値
    lookTarget: 0,
    scroll: 0, // スクロール連動分
    drawn: -1,
    lastTime: 0,
    idleSince: 0,
    raf: 0,
    visible: false,
    reduced: false,
    drag: null as null | { id: number; x: number; t: number; samples: { x: number; t: number }[] },
    tween: null as null | { from: number; to: number; start: number; dur: number },
  })
  const controls = useRef<{ kick: () => void; load: () => void } | null>(null)

  useImperativeHandle(
    ref,
    () => ({
      rotateTo(deg: number) {
        const st = s.current
        const current = st.base + st.look + st.scroll
        const delta = mod(deg - current + 180, 360) - 180
        const now = performance.now()
        st.velocity = 0
        st.idleSince = now + 2500 // 見せたい向きでしばらく止めておく
        st.tween = st.reduced
          ? null
          : { from: st.base, to: st.base + delta, start: now, dur: 500 + Math.abs(delta) * 3 }
        if (st.reduced) st.base += delta
        setInteracted(true)
        controls.current?.load()
        controls.current?.kick()
      },
    }),
    [],
  )

  const onAngleChangeRef = useRef(onAngleChange)
  useEffect(() => {
    onAngleChangeRef.current = onAngleChange
  }, [onAngleChange])

  useEffect(() => {
    const stage = stageRef.current
    const canvas = canvasRef.current
    if (!stage || !canvas) return
    const st = s.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    st.reduced = media.matches
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    st.idleSince = performance.now()
    let disposed = false

    const angle = () => st.base + st.look + st.scroll

    const nearestLoaded = (idx: number) => {
      if (st.frames[idx]) return idx
      for (let d = 1; d < FRAME_COUNT / 2 + 1; d++) {
        if (st.frames[mod(idx + d, FRAME_COUNT)]) return mod(idx + d, FRAME_COUNT)
        if (st.frames[mod(idx - d, FRAME_COUNT)]) return mod(idx - d, FRAME_COUNT)
      }
      return -1
    }

    const resize = () => {
      const rect = stage.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(rect.width * dpr)
      canvas.height = Math.round(rect.height * dpr)
      st.drawn = -1
      draw()
    }

    const draw = () => {
      const idx = nearestLoaded(mod(Math.round(angle() / STEP_DEG), FRAME_COUNT))
      if (idx < 0 || idx === st.drawn) return
      const frame = st.frames[idx]
      if (!frame) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(frame, 0, 0, canvas.width, canvas.height)
      st.drawn = idx
      const deg = Math.round(idx * STEP_DEG)
      setValueNow(deg)
      onAngleChangeRef.current?.(deg)
    }

    const tick = (now: number) => {
      st.raf = 0
      const dt = Math.min(64, now - (st.lastTime || now))
      st.lastTime = now
      let active = false

      // 指定角度への回転（rotateTo）
      if (st.tween && !st.drag) {
        const t = Math.min(1, (now - st.tween.start) / st.tween.dur)
        const eased = 1 - Math.pow(1 - t, 3)
        st.base = st.tween.from + (st.tween.to - st.tween.from) * eased
        if (t >= 1) st.tween = null
        active = true
      } else if (st.drag) {
        st.tween = null
      }

      // 慣性
      if (!st.tween && !st.drag && Math.abs(st.velocity) > 0.002) {
        st.base += st.velocity * dt
        st.velocity *= Math.pow(0.94, dt / 16.7)
        active = true
      } else if (!st.drag && !st.tween) {
        st.velocity = 0
      }

      // 自動回転（操作から 3.5 秒たったら再開）
      if (
        autoRotate &&
        !st.reduced &&
        !st.drag &&
        !st.tween &&
        st.visible &&
        now - st.idleSince > 3500
      ) {
        st.base += 0.012 * dt
        active = true
      }

      // カーソル追従（ゆるやかに近づける）
      const diff = st.lookTarget - st.look
      if (Math.abs(diff) > 0.05) {
        st.look += diff * Math.min(1, dt / 220)
        active = true
      }

      draw()
      if (active && st.visible && !disposed) st.raf = requestAnimationFrame(tick)
    }

    const kick = () => {
      if (!st.raf && !disposed) {
        st.lastTime = 0
        st.raf = requestAnimationFrame(tick)
      }
    }

    // ── フレームの読み込み（ページの読み込みが落ち着いてから、粗い角度順に）──
    let loadingStarted = false
    const startLoading = async () => {
      if (loadingStarted) return
      loadingStarted = true
      const fmt = await detectFormat()
      let cursor = 0
      const worker = async () => {
        while (!disposed && cursor < LOAD_ORDER.length) {
          const idx = LOAD_ORDER[cursor++]
          const img = new window.Image()
          img.decoding = 'async'
          img.src = `/mascot/turntable/${fmt}/${String(idx).padStart(2, '0')}.${fmt}`
          try {
            await img.decode()
            st.frames[idx] =
              'createImageBitmap' in window ? await createImageBitmap(img).catch(() => img) : img
            if (idx === 0) setCanvasReady(true)
            st.drawn = -1
            draw()
          } catch {
            // 読み込みに失敗したコマは近いコマで代用する
          }
        }
      }
      await Promise.all(Array.from({ length: 6 }, worker))
    }

    const scheduleLoad = () => {
      const go = () => void startLoading()
      if (priority) {
        if (document.readyState === 'complete') setTimeout(go, 150)
        else window.addEventListener('load', () => setTimeout(go, 150), { once: true })
      } else if ('requestIdleCallback' in window) {
        window.requestIdleCallback(go, { timeout: 1500 })
      } else {
        setTimeout(go, 300)
      }
    }

    controls.current = { kick, load: () => void startLoading() }

    const io = new IntersectionObserver(
      ([entry]) => {
        st.visible = entry.isIntersecting
        if (entry.isIntersecting) {
          scheduleLoad()
          kick()
        }
      },
      { rootMargin: '400px 0px' },
    )
    io.observe(stage)

    // ── スクロール連動 ──
    const scrollTarget = scrollTargetId ? document.getElementById(scrollTargetId) : null
    const onScroll = () => {
      if (!scrollTarget || st.reduced) return
      const r = scrollTarget.getBoundingClientRect()
      const progress = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height * 0.85)))
      st.scroll = progress * scrollDegrees
      draw()
    }
    if (scrollTarget) {
      window.addEventListener('scroll', onScroll, { passive: true })
      onScroll()
    }

    // ── カーソル追従 ──
    const onPointerMoveWindow = (e: PointerEvent) => {
      if (!followPointer || !finePointer || st.reduced || st.drag || e.pointerType !== 'mouse')
        return
      const r = stage.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth / 2)))
      st.lookTarget = nx * 40
      kick()
    }
    if (followPointer)
      window.addEventListener('pointermove', onPointerMoveWindow, { passive: true })

    // ── ドラッグ ──
    const degPerPx = () => 360 / (stage.getBoundingClientRect().width * 1.6)
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return
      st.drag = { id: e.pointerId, x: e.clientX, t: performance.now(), samples: [] }
      st.velocity = 0
      st.idleSince = performance.now()
      stage.setPointerCapture(e.pointerId)
      setDragging(true)
      setInteracted(true)
      void startLoading()
    }
    const onMove = (e: PointerEvent) => {
      if (!st.drag || e.pointerId !== st.drag.id) return
      const now = performance.now()
      const dx = e.clientX - st.drag.x
      st.base += dx * degPerPx()
      st.drag.x = e.clientX
      st.drag.samples.push({ x: dx * degPerPx(), t: now })
      st.drag.samples = st.drag.samples.filter((p) => now - p.t < 90)
      st.idleSince = now
      draw()
    }
    const onUp = (e: PointerEvent) => {
      if (!st.drag || e.pointerId !== st.drag.id) return
      const now = performance.now()
      const recent = st.drag.samples.filter((p) => now - p.t < 90)
      const moved = recent.reduce((sum, p) => sum + p.x, 0)
      const span = recent.length > 1 ? now - recent[0].t : 0
      st.velocity = !st.reduced && span > 0 ? Math.max(-1.2, Math.min(1.2, moved / span)) : 0
      st.drag = null
      st.idleSince = now
      setDragging(false)
      kick()
    }
    stage.addEventListener('pointerdown', onDown)
    stage.addEventListener('pointermove', onMove)
    stage.addEventListener('pointerup', onUp)
    stage.addEventListener('pointercancel', onUp)

    // ── キーボード（role="slider"）──
    const onKey = (e: KeyboardEvent) => {
      const step = e.shiftKey ? 45 : 15
      let handled = true
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') st.base += step
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') st.base -= step
      else if (e.key === 'Home') st.base -= mod(angle(), 360)
      else if (e.key === 'End') st.base += 180 - mod(angle(), 360)
      else handled = false
      if (handled) {
        e.preventDefault()
        st.velocity = 0
        st.idleSince = performance.now()
        setInteracted(true)
        void startLoading()
        draw()
      }
    }
    stage.addEventListener('keydown', onKey)

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(st.raf)
        st.raf = 0
      } else kick()
    }
    document.addEventListener('visibilitychange', onVisibility)
    const onMotionChange = () => {
      st.reduced = media.matches
    }
    media.addEventListener('change', onMotionChange)

    const ro = new ResizeObserver(resize)
    ro.observe(stage)

    return () => {
      disposed = true
      controls.current = null
      cancelAnimationFrame(st.raf)
      st.raf = 0
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onPointerMoveWindow)
      stage.removeEventListener('pointerdown', onDown)
      stage.removeEventListener('pointermove', onMove)
      stage.removeEventListener('pointerup', onUp)
      stage.removeEventListener('pointercancel', onUp)
      stage.removeEventListener('keydown', onKey)
      document.removeEventListener('visibilitychange', onVisibility)
      media.removeEventListener('change', onMotionChange)
    }
  }, [autoRotate, followPointer, priority, scrollDegrees, scrollTargetId])

  return (
    <div className={`relative select-none ${className}`}>
      {/* 足もとの影 */}
      <div
        aria-hidden="true"
        className="absolute bottom-[1%] left-1/2 h-[7%] w-[62%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(60_30_25/0.32),transparent)] motion-safe:animate-[shadow-breathe_5s_ease-in-out_infinite]"
      />
      <div
        ref={stageRef}
        role="slider"
        tabIndex={0}
        aria-label={`${label}（左右にドラッグ、または矢印キーで回転できます）`}
        aria-valuemin={0}
        aria-valuemax={355}
        aria-valuenow={valueNow}
        aria-valuetext={`${describeAngle(valueNow)}（${valueNow}°）`}
        className={`relative touch-pan-y rounded-[2rem] outline-offset-8 ${
          dragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{ aspectRatio: `${FRAME_W} / ${FRAME_H}` }}
      >
        <div className="absolute inset-0 motion-safe:animate-[bob_5s_ease-in-out_infinite]">
          <Image
            src={poster}
            alt={label}
            fill
            sizes={sizes}
            preload={priority}
            loading={priority ? 'eager' : 'lazy'}
            draggable={false}
            className={`object-contain transition-opacity duration-300 ${
              canvasReady && (interacted || valueNow !== 0) ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={`absolute inset-0 size-full transition-opacity duration-300 ${
              canvasReady && (interacted || valueNow !== 0) ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>
      </div>
      {showHint ? (
        <p
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-[-0.5rem] left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-paper/90 px-4 py-2 text-xs font-bold tracking-[0.08em] whitespace-nowrap text-ink shadow-[0_10px_30px_-12px_rgb(43_32_27/0.35)] backdrop-blur transition-all duration-500 ${
            interacted ? 'translate-y-2 opacity-0' : 'opacity-100'
          }`}
        >
          <RotateIcon className="size-4 text-pink-deep motion-safe:animate-[hint-nudge_1.6s_ease-in-out_infinite]" />
          ドラッグでくるっと回せます
        </p>
      ) : null}
    </div>
  )
}
