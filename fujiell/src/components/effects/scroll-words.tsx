import { Fragment, type ElementType } from 'react'

import { glueClosers, PHRASE_CLASS, splitPhrases } from '@/components/ui/phrase'

type Props = {
  text: string
  as?: ElementType
  className?: string
  id?: string
}

/**
 * スクロールに合わせて文章が文節ごとに灯っていく（CSS のスクロール連動アニメーション）。
 * 改行も文節の切れ目でだけ起こる。
 * 非対応ブラウザ・視差効果を減らす設定では、最初から普通の文章として表示される。
 */
export function ScrollWords({ text, as: Tag = 'p', className = '', id }: Props) {
  const phrases = splitPhrases(text)
  const step = Math.min(1.6, 52 / phrases.length)
  return (
    <Tag
      id={id}
      className={`scroll-words ${PHRASE_CLASS} ${className}`}
      style={{ '--step': `${step}%` } as React.CSSProperties}
    >
      {phrases.map((phrase, i) => (
        <Fragment key={i}>
          {i > 0 ? <wbr /> : null}
          <span style={{ '--i': i } as React.CSSProperties}>{glueClosers(phrase)}</span>
        </Fragment>
      ))}
    </Tag>
  )
}
