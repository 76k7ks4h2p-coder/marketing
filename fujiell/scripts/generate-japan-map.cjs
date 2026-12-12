// 実行方法（依存はリポジトリに含めない）:
//   npm i --no-save world-atlas@2 topojson-client@3 && node scripts/generate-japan-map.cjs
// 出力された japan-dots.ts を src/content/japan-map.ts として保存する
// 日本のドットマップ（Natural Earth 1:10m / パブリックドメイン）を生成する
const topo = require('topojson-client')
const world = require('world-atlas/countries-10m.json')
const fs = require('fs')
const countries = topo.feature(world, world.objects.countries)
const japan = countries.features.find((f) => f.properties.name === 'Japan')
if (!japan) throw new Error('Japan not found')
const polys =
  japan.geometry.type === 'MultiPolygon' ? japan.geometry.coordinates : [japan.geometry.coordinates]

// 表示範囲（沖縄・小笠原は除外。九州〜北海道）
const LON0 = 128.6,
  LON1 = 146.2,
  LAT0 = 30.95,
  LAT1 = 45.6
const K = Math.cos((38 * Math.PI) / 180) // 経度方向の縮尺補正
const W = 1000
const scale = W / ((LON1 - LON0) * K)
const H = Math.round((LAT1 - LAT0) * scale)
const project = (lon, lat) => [(lon - LON0) * K * scale, (LAT1 - lat) * scale]

function inRing(x, y, ring) {
  let inside = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i],
      [xj, yj] = ring[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside
  }
  return inside
}
function inJapan(lon, lat) {
  for (const poly of polys) {
    if (inRing(lon, lat, poly[0])) {
      let hole = false
      for (let h = 1; h < poly.length; h++) if (inRing(lon, lat, poly[h])) hole = true
      if (!hole) return true
    }
  }
  return false
}
// 投影座標で等間隔グリッド（六方配置）
const STEP = 15 // viewBox 単位
const dots = []
let row = 0
for (let y = STEP / 2; y < H; y += STEP * 0.866, row++) {
  for (let x = (row % 2 ? STEP / 2 : 0) + STEP / 2; x < W; x += STEP) {
    const lon = LON0 + x / scale / K
    const lat = LAT1 - y / scale
    // ドットの中心と周辺 4 点のどれかが陸地なら採用（細い半島や島も拾う）
    const r = (STEP * 0.42) / scale
    const hit = [
      [0, 0],
      [r / K, 0],
      [-r / K, 0],
      [0, r],
      [0, -r],
    ].some(([dx, dy]) => inJapan(lon + dx, lat + dy))
    if (hit) dots.push([+x.toFixed(1), +y.toFixed(1)])
  }
}
const places = {
  fukuyama: [133.37, 34.55], // 福山市神辺町
  miyazaki: [131.3, 32.15], // 宮崎県
  kagawa: [134.1, 34.3], // 香川県
  okayama: [133.93, 34.68], // 岡山市
  onuma: [140.67, 41.98], // 北海道七飯町大沼
}
const round1 = (v) => +v.toFixed(1)
const projected = Object.fromEntries(
  Object.entries(places).map(([k, [lon, lat]]) => [k, project(lon, lat).map(round1)]),
)
console.log('viewBox', W, H, 'dots', dots.length, projected)

// 瀬戸内（福山・岡山・香川）の拡大図。本図と同じ投影で範囲を切り出し、細かいドットで描く
const IN_LON0 = 132.95,
  IN_LON1 = 134.55,
  IN_LAT0 = 33.95,
  IN_LAT1 = 34.95
const [bx0, by0] = project(IN_LON0, IN_LAT1)
const [bx1, by1] = project(IN_LON1, IN_LAT0)
const IN_W = 400
const zoom = IN_W / (bx1 - bx0)
const IN_H = Math.round((by1 - by0) * zoom)
const IN_STEP = 9
const insetDots = []
row = 0
for (let y = IN_STEP / 2; y < IN_H; y += IN_STEP * 0.866, row++) {
  for (let x = (row % 2 ? IN_STEP / 2 : 0) + IN_STEP / 2; x < IN_W; x += IN_STEP) {
    const mx = bx0 + x / zoom
    const my = by0 + y / zoom
    const lon = LON0 + mx / scale / K
    const lat = LAT1 - my / scale
    const r = (IN_STEP * 0.42) / zoom / scale
    const hit = [
      [0, 0],
      [r / K, 0],
      [-r / K, 0],
      [0, r],
      [0, -r],
    ].some(([dx, dy]) => inJapan(lon + dx, lat + dy))
    if (hit) insetDots.push([round1(x), round1(y)])
  }
}
const insetPlaces = Object.fromEntries(
  ['fukuyama', 'okayama', 'kagawa'].map((k) => {
    const [x, y] = project(...places[k])
    return [k, [round1((x - bx0) * zoom), round1((y - by0) * zoom)]]
  }),
)
console.log('inset', IN_W, IN_H, 'dots', insetDots.length, insetPlaces)

const out = `// 自動生成ファイル（scripts/generate-japan-map.cjs で再生成）
// Natural Earth 1:10m（パブリックドメイン）から作成した日本のドットマップ
export const JAPAN_MAP_VIEWBOX = { width: ${W}, height: ${H} } as const
export const JAPAN_MAP_DOT_STEP = ${STEP}
export const JAPAN_MAP_DOTS: ReadonlyArray<readonly [number, number]> = ${JSON.stringify(dots)}
export const JAPAN_MAP_PLACES = ${JSON.stringify(projected)} as const

/** 瀬戸内の拡大図（bounds は本図の座標での切り出し範囲） */
export const SETOUCHI_INSET = {
  viewBox: { width: ${IN_W}, height: ${IN_H} },
  bounds: { x: ${round1(bx0)}, y: ${round1(by0)}, width: ${round1(bx1 - bx0)}, height: ${round1(by1 - by0)} },
  dotStep: ${IN_STEP},
  dots: ${JSON.stringify(insetDots)} as ReadonlyArray<readonly [number, number]>,
  places: ${JSON.stringify(insetPlaces)},
} as const
`
fs.writeFileSync('japan-dots.ts', out)
