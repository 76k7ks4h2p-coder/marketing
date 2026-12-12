import { ViewTransition } from 'react'

/**
 * ページごとに作り直されるテンプレート。
 * 画面遷移のたびに旧ページはふわっと消え、新ページは下から現れる（ヘッダーは固定のまま）。
 * View Transitions API 非対応のブラウザでは、通常どおり即座に切り替わる。
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-fade" exit="page-fade" default="none">
      <div>{children}</div>
    </ViewTransition>
  )
}
