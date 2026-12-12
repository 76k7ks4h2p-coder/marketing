'use client'

import { type RefObject, useEffect, useRef, useState } from 'react'

/*
 * 霜降りマーブル（WebGL）
 * - cream：マスコットの毛並みと同じ「クリーム × ピンクの霜降り」
 * - wagyu：赤身に脂（サシ）が網目状に入った、和牛の霜降り
 * ゆっくり流れ続け、カーソル（スマホではタップ）の位置で墨流しのように渦を巻く。
 * - 画面外・タブ非表示の間は描画を止める
 * - 「視差効果を減らす」設定では 1 枚だけ描いて止める
 * - WebGL が使えない環境では、親要素の CSS 背景がそのまま見える
 */

const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`

const HEAD = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;
uniform float uStir;
uniform float uScroll;
uniform float uZoom;

vec2 hash2(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(dot(hash2(i), f), dot(hash2(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)), u.x),
             mix(dot(hash2(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)), dot(hash2(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = m * p; a *= 0.5; }
  return v;
}

void main() {
  float aspect = uRes.x / uRes.y;
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0) * SCALE / uZoom;
  p.y -= uScroll;
  float t = uTime * 0.03;

  vec2 pp = (uPointer - 0.5) * vec2(aspect, 1.0) * SCALE / uZoom;
  pp.y -= uScroll;
  vec2 d = p - pp;
  float sw = uStir * 2.2 * exp(-dot(d, d) * 1.6);
  float c = cos(sw);
  float s = sin(sw);
  p = pp + mat2(c, -s, s, c) * d;

  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, 1.3 - t)));
  vec2 r = vec2(fbm(p + 2.4 * q + vec2(1.7 + t * 0.6, 9.2)), fbm(p + 2.4 * q + vec2(8.3, 2.8 - t * 0.4)));
  float f = fbm(p + 2.6 * r);
`

const CREAM = `
#define SCALE 1.6
${HEAD}
  // 文字の載る左上は淡く、右下ほど霜降りが濃くなる
  float bias = mix(-0.16, 0.1, smoothstep(0.05, 0.95, uv.x * 0.75 + (1.0 - uv.y) * 0.25));
  float blot = smoothstep(-0.02, 0.5, f + 0.32 * length(q) + 0.1 * r.y + bias);
  float vein = 1.0 - smoothstep(0.0, 0.16, abs(sin((f * 2.2 + r.x * 1.3) * 3.14159)));
  float fine = 1.0 - smoothstep(0.0, 0.08, abs(sin((r.y * 3.0 + f) * 3.14159 * 2.3)));

  vec3 cream = vec3(0.984, 0.965, 0.933);
  vec3 blush = vec3(0.976, 0.855, 0.835);
  vec3 pink = vec3(0.945, 0.655, 0.635);
  vec3 col = mix(cream, mix(blush, pink, smoothstep(0.35, 1.0, blot)), blot);
  col = mix(col, vec3(0.995, 0.985, 0.968), (vein * 0.85 + fine * 0.45) * blot);
  float edge = 1.0 - smoothstep(0.0, 0.06, abs(blot - 0.18));
  col = mix(col, pink, edge * 0.25);
  gl_FragColor = vec4(col, 1.0);
}`

const WAGYU = `
#define SCALE 2.4
${HEAD}
  // 赤身：深い赤〜明るい赤のゆらぎ
  float tone = smoothstep(-0.35, 0.45, f + 0.45 * r.x - 0.2 * q.y);
  vec3 col = mix(vec3(0.42, 0.06, 0.1), vec3(0.66, 0.12, 0.17), tone);
  col = mix(col, vec3(0.78, 0.22, 0.24), smoothstep(0.6, 1.0, tone) * 0.5);

  // サシ（脂）：太さの違う筋が網目状につながり、すき間に細かな霜が降る
  vec2 w = p + 0.9 * q + 0.35 * r;
  float density = smoothstep(-0.3, 0.3, q.x - 0.5 * q.y + 0.2);
  float l1 = 1.0 - smoothstep(0.0, 0.065 * (0.6 + 0.6 * density), abs(noise(w * 1.9)));
  float l2 = 1.0 - smoothstep(0.0, 0.048 * (0.5 + 0.7 * density), abs(noise(w * 4.0 + 7.1)));
  float l3 = (1.0 - smoothstep(0.0, 0.04, abs(noise(w * 8.0 + 3.3)))) * density;
  float fleck = smoothstep(0.28, 0.34, noise(w * 11.0 - 2.0)) * density;
  float fat = smoothstep(0.04, 0.82, max(max(l1, l2 * 0.95), max(l3 * 0.8, fleck)));
  // 脂はほんのり桃色に（背景のクリームと混ざって文字の形が崩れないように）
  vec3 fatCol = mix(vec3(0.85, 0.47, 0.49), vec3(0.97, 0.83, 0.8), smoothstep(0.2, 0.9, fat));
  col = mix(col, fatCol, fat);
  gl_FragColor = vec4(col, 1.0);
}`

const SHADERS = { cream: CREAM, wagyu: WAGYU } as const

/** 描画解像度（CSS ピクセルに対する倍率）。模様がやわらかいので低解像度で十分 */
const RENDER_SCALE = { cream: 0.5, wagyu: 0.6 } as const
const FRAME_INTERVAL = 1000 / 40

/** 外から模様を動かすための値（例：スクロールに合わせて寄っていく） */
export type MarblingControl = { zoom: number }

type Props = {
  className?: string
  variant?: keyof typeof SHADERS
  control?: RefObject<MarblingControl>
}

export function MarblingCanvas({ className = '', variant = 'cream', control }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
      preserveDrawingBuffer: false,
    })
    if (!gl) return

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)
      if (!sh) return null
      gl.shaderSource(sh, src)
      gl.compileShader(sh)
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null
    }
    const vs = compile(gl.VERTEX_SHADER, VERT)
    const fs = compile(gl.FRAGMENT_SHADER, SHADERS[variant])
    const program = gl.createProgram()
    if (!vs || !fs || !program) return
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
    gl.useProgram(program)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(program, 'a')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const u = {
      res: gl.getUniformLocation(program, 'uRes'),
      time: gl.getUniformLocation(program, 'uTime'),
      pointer: gl.getUniformLocation(program, 'uPointer'),
      stir: gl.getUniformLocation(program, 'uStir'),
      scroll: gl.getUniformLocation(program, 'uScroll'),
      zoom: gl.getUniformLocation(program, 'uZoom'),
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const seed = 18 + Math.random() * 40 // 訪れるたびに少し違う模様から始まる
    const scale = RENDER_SCALE[variant]
    const state = {
      raf: 0,
      last: 0,
      visible: true,
      lost: false,
      pointer: { x: 0.72, y: 0.45 },
      target: { x: 0.72, y: 0.45 },
      stir: 0,
      prev: null as null | { x: number; y: number; t: number },
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const w = Math.max(1, Math.round(rect.width * scale))
      const h = Math.max(1, Math.round(rect.height * scale))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
        gl.viewport(0, 0, w, h)
      }
    }

    const render = (now: number) => {
      if (state.lost) return
      const rect = canvas.getBoundingClientRect()
      state.pointer.x += (state.target.x - state.pointer.x) * 0.08
      state.pointer.y += (state.target.y - state.pointer.y) * 0.08
      state.stir *= 0.985
      gl.uniform2f(u.res, canvas.width, canvas.height)
      gl.uniform1f(u.time, reduced ? seed : seed + now / 1000)
      gl.uniform2f(u.pointer, state.pointer.x, state.pointer.y)
      gl.uniform1f(u.stir, state.stir)
      gl.uniform1f(u.scroll, reduced ? 0 : Math.max(0, -rect.top / Math.max(1, rect.height)) * 0.8)
      gl.uniform1f(u.zoom, Math.max(0.2, control?.current.zoom ?? 1))
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    const loop = (now: number) => {
      state.raf = 0
      if (!state.visible || document.hidden || state.lost) return
      if (now - state.last >= FRAME_INTERVAL) {
        state.last = now
        render(now)
      }
      state.raf = requestAnimationFrame(loop)
    }
    const start = () => {
      if (reduced) {
        render(performance.now())
        return
      }
      if (!state.raf) state.raf = requestAnimationFrame(loop)
    }

    resize()
    render(performance.now())
    setReady(true)
    start()

    // かき混ぜる：動かした速さのぶん渦が強くなり、止めるとゆっくりほどける
    const stirAt = (clientX: number, clientY: number, boost: number) => {
      const rect = canvas.getBoundingClientRect()
      const x = (clientX - rect.left) / rect.width
      const y = 1 - (clientY - rect.top) / rect.height
      if (x < -0.1 || x > 1.1 || y < -0.1 || y > 1.1) return
      state.target = { x, y }
      state.stir = Math.min(2.4, state.stir + boost)
    }
    const onMove = (e: PointerEvent) => {
      if (reduced || e.pointerType !== 'mouse') return
      const now = performance.now()
      const prev = state.prev
      state.prev = { x: e.clientX, y: e.clientY, t: now }
      if (!prev) return
      const dist = Math.hypot(e.clientX - prev.x, e.clientY - prev.y)
      stirAt(e.clientX, e.clientY, Math.min(0.12, dist * 0.0016))
    }
    const onDown = (e: PointerEvent) => {
      if (reduced || e.pointerType === 'mouse') return
      stirAt(e.clientX, e.clientY, 0.9)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })

    const io = new IntersectionObserver(([entry]) => {
      state.visible = entry.isIntersecting
      if (state.visible) start()
    })
    io.observe(canvas)
    const ro = new ResizeObserver(() => {
      resize()
      render(performance.now())
    })
    ro.observe(canvas)
    const onVisibility = () => {
      if (!document.hidden) start()
    }
    document.addEventListener('visibilitychange', onVisibility)
    const onLost = (e: Event) => {
      e.preventDefault()
      state.lost = true
      setReady(false)
    }
    canvas.addEventListener('webglcontextlost', onLost)

    return () => {
      cancelAnimationFrame(state.raf)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      document.removeEventListener('visibilitychange', onVisibility)
      canvas.removeEventListener('webglcontextlost', onLost)
      // コンテキストは canvas と一緒に破棄される（開発時の再マウントで使い回せるよう明示的には失わせない）
      gl.deleteProgram(program)
      gl.deleteBuffer(buf)
    }
  }, [variant, control])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`transition-opacity duration-[1.2s] ${ready ? 'opacity-100' : 'opacity-0'} ${className}`}
    />
  )
}
