import { ViewTransition } from 'react'

/**
 * ページごとに作り直されるテンプレート。
 * 画面遷移のたびに、新しいページがリンクを押した位置から円く広がって現れ、古いページは奥へ沈む
 * （ヘッダーは固定のまま）。View Transitions API 非対応のブラウザでは、通常どおり即座に切り替わる。
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-reveal" exit="page-recede" default="none">
      <div>{children}</div>
    </ViewTransition>
  )
}
