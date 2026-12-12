import path from 'node:path'

import type { NextConfig } from 'next'

// このサイトはリポジトリ直下（OwnerBase）とは独立したプロジェクト。
// Turbopack とファイルトレースの基準をこのディレクトリに固定し、親のロックファイルを拾わないようにする。
const projectRoot = path.resolve(__dirname)

const nextConfig: NextConfig = {
  // 現行サイト（WordPress）と同じ「末尾スラッシュ付き」の URL を維持し、
  // リニューアル時のリンク切れや検索評価の分散を防ぐ
  trailingSlash: true,
  poweredByHeader: false,
  turbopack: {
    root: projectRoot,
  },
  outputFileTracingRoot: projectRoot,
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 85],
  },
  experimental: {
    // ページ遷移時のクロスフェード（React の <ViewTransition>）を有効化
    viewTransition: true,
  },
}

export default nextConfig
