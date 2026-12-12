import { FUJI_MARK_PATH, FUJI_MARK_VIEWBOX } from './fuji-mark-path'

/**
 * ロゴマークの実体。ルートレイアウトで 1 回だけ描画し、各所からは <use> で参照する
 * （12KB 程度のパスをページ内で何度も繰り返さないため）。
 */
export function FujiMarkSymbol() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute" focusable="false">
      <symbol id="fuji-mark" viewBox={FUJI_MARK_VIEWBOX}>
        <path fill="currentColor" fillRule="evenodd" d={FUJI_MARK_PATH} />
      </symbol>
    </svg>
  )
}

type MarkProps = {
  className?: string
  title?: string
}

/** ロゴマーク（色は currentColor。既定はコーポレートブルー） */
export function FujiMark({ className, title }: MarkProps) {
  return (
    <svg
      viewBox={FUJI_MARK_VIEWBOX}
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <use href="#fuji-mark" />
    </svg>
  )
}

type LogoProps = {
  className?: string
  /** 'blue'（通常）/ 'white'（暗い背景用） */
  tone?: 'blue' | 'white'
}

/** ロゴタイプ（マーク + 「Meat is Meal / フジエール」） */
export function Logo({ className = '', tone = 'blue' }: LogoProps) {
  const color = tone === 'white' ? 'text-white' : 'text-blue'
  return (
    <span className={`inline-flex items-center gap-2.5 ${color} ${className}`}>
      <FujiMark className="size-9 shrink-0 sm:size-10" />
      <span className="flex flex-col leading-none" aria-hidden="true">
        <span className="font-display text-[0.7rem] tracking-[0.08em] italic opacity-90 sm:text-[0.75rem]">
          Meat is Meal
        </span>
        <span className="mt-1 font-maru text-[1.35rem] font-black tracking-[0.06em] sm:text-[1.5rem]">
          フジエール
        </span>
      </span>
      <span className="sr-only">株式会社フジエール</span>
    </span>
  )
}
