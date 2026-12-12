import { Fragment, type ReactNode } from 'react'

type Props = {
  items: ReactNode[]
  className?: string
  /** 区切りの記号 */
  separator?: ReactNode
}

/** 横に流れ続ける帯。読み上げは 1 回分だけにし、マウスを乗せると止まる */
export function Marquee({ items, className = '', separator }: Props) {
  const row = (hidden: boolean) => (
    <div
      aria-hidden={hidden || undefined}
      data-scroll-skew=""
      className="flex shrink-0 items-center"
    >
      {items.map((item, i) => (
        <Fragment key={i}>
          <span className="px-6 whitespace-nowrap md:px-10">{item}</span>
          {separator ? <span aria-hidden="true">{separator}</span> : null}
        </Fragment>
      ))}
    </div>
  )
  return (
    <div className={`group overflow-clip ${className}`}>
      <div className="marquee-track flex w-max group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
