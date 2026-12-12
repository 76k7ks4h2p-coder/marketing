import 'server-only'

import { loadDefaultJapaneseParser } from 'budoux'
import { Fragment, type ReactNode } from 'react'

/*
 * 和文を文節（BudouX）で区切る。サーバーでのみ実行するので、ブラウザに JS は増えない。
 * Safari などは CSS の word-break: auto-phrase に未対応のため、
 * 文字間の改行を keep-all で止め、文節の切れ目に <wbr> を入れて
 * 「おい/しい」のような語の途中での改行を防ぐ。
 */
const parser = loadDefaultJapaneseParser()

/** 文節の配列。中黒「・」の直後でも区切る（「計量・アウトパック」など） */
export function splitPhrases(text: string, extra?: RegExp): string[] {
  return parser
    .parse(text)
    .flatMap((phrase) => phrase.split(/(?<=・)/))
    .flatMap((phrase) => (extra ? phrase.split(extra) : [phrase]))
    .filter(Boolean)
}

/** keep-all と <wbr> の組み合わせで、文節の切れ目でだけ改行させる */
export const PHRASE_CLASS = '[word-break:keep-all] [overflow-wrap:break-word]'

/**
 * 文節の途中にある閉じかっこ（」” など）の直後では改行させない。
 * keep-all でも記号の後ろは改行できるため、「おいしい」/を のような分かれ方を防ぐ。
 */
export function glueClosers(phrase: string): ReactNode {
  const pieces = phrase.split(/([」』）)】〕〉》”’]\S)/)
  if (pieces.length === 1) return phrase
  return pieces.map((piece, i) =>
    i % 2 === 1 ? (
      <span key={i} className="whitespace-nowrap">
        {piece}
      </span>
    ) : (
      piece
    ),
  )
}

/** 住所は「県・市・町」の後ろでも改行できるようにする */
export const ADDRESS_BREAKS = /(?<=[都道府県市区郡町村])(?=.)/

type Props = {
  children: string
  /** 追加の区切り位置（例：ADDRESS_BREAKS） */
  extra?: RegExp
}

export function Phrase({ children, extra }: Props) {
  return (
    <span className={PHRASE_CLASS}>
      {splitPhrases(children, extra).map((part, i) => (
        <Fragment key={i}>
          {i > 0 ? <wbr /> : null}
          {glueClosers(part)}
        </Fragment>
      ))}
    </span>
  )
}

/** 文字列ならそのまま Phrase に、要素（<br /> 入りなど）なら手を加えない */
export function maybePhrase<T>(node: T) {
  return typeof node === 'string' ? <Phrase>{node}</Phrase> : node
}
