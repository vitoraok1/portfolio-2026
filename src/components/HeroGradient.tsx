import { useEffect, useRef } from 'react'
import { REDUCE, useMediaQuery } from '../motion'

// Velaris WebGL simplex-noise shader adaptado à paleta Mood da Hero (lavanda → lilás → pêssego) com grão fino.
const VERTEX_SHADER = `
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`

const FRAGMENT_SHADER = `
precision highp float;
varying vec2 vUv;

uniform vec2  u_resolution;
uniform float u_time;
uniform float u_grain;
uniform vec3  u_colors[4];
uniform vec3  u_bg;

vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }

float snoise(vec2 v) {
  const vec4 C = vec4(
    0.211324865405187, 0.366025403784439,
    -0.577350269189626, 0.024390243902439
  );
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x  = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void main() {
  vec2 uv = vUv;
  float ratio = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 p = uv - 0.5;
  p.x *= ratio;

  float t = u_time * 0.1;

  float n1 = snoise(p * 0.4 + vec2(t * 0.2, -t * 0.3));
  float n2 = snoise(p * 0.55 + vec2(-t * 0.15, t * 0.25) + n1 * 0.25);
  float n3 = snoise(p * 0.75 + vec2(t * 0.1, -t * 0.2) + n2 * 0.2);

  vec3 col = u_bg;

  float dist = length(p) * 1.35;
  float vignette = 1.0 - smoothstep(0.35, 1.35, dist);

  col = mix(col, u_colors[0], smoothstep(-0.25, 0.5, n1) * 0.8);
  col = mix(col, u_colors[1], smoothstep(-0.15, 0.6, n2) * 0.72);
  col = mix(col, u_colors[2], smoothstep(-0.3, 0.45, n3) * 0.65);
  col = mix(col, u_colors[3], smoothstep(-0.05, 0.65, n1 * n2) * 0.55);

  // Mantém a base mais clara (pêssego) para contraste natural com o texto preto embaixo (vUv.y = 0 é a base).
  float bottomLight = smoothstep(0.55, 0.0, uv.y);
  col = mix(col, u_colors[3], bottomLight * 0.45);

  float glow = smoothstep(0.85, 0.0, dist) * 0.14;
  col += u_colors[2] * glow;

  // Vinheta suave nas bordas superiores sem escurecer para preto.
  col = mix(col * 0.82, col, vignette);

  float grain = fract(sin(dot(uv * u_resolution, vec2(12.9898, 78.233))) * 43758.5453 + fract(u_time));
  col += (grain - 0.5) * u_grain * 0.12;

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`

const DEFAULT_BG = '#655594'
const DEFAULT_COLORS: readonly [string, string, string, string] = [
  '#7868b2', // lavanda-índigo
  '#b297cd', // lilás suave
  '#ffc7a0', // pêssego quente
  '#ffd3ab', // pêssego claro (base)
]
const STATIC_T = 7.5

const hexToRgb = (hex: string): [number, number, number] => {
  const h = hex.replace('#', '')
  return [
    parseInt(h.slice(0, 2), 16) / 255,
    parseInt(h.slice(2, 4), 16) / 255,
    parseInt(h.slice(4, 6), 16) / 255,
  ]
}

export interface HeroGradientProps {
  bg?: string
  colors?: readonly [string, string, string, string]
  speed?: number
  grain?: number
  className?: string
}

export default function HeroGradient({
  bg = DEFAULT_BG,
  colors = DEFAULT_COLORS,
  speed = 1.4,
  grain = 0.55,
  className = '',
}: HeroGradientProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduce = useMediaQuery(REDUCE)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' })
    if (!gl) return

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER)
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER)
    const program = gl.createProgram()!
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)

    const pos = gl.getAttribLocation(program, 'position')
    gl.enableVertexAttribArray(pos)
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0)

    const locs = {
      res: gl.getUniformLocation(program, 'u_resolution'),
      time: gl.getUniformLocation(program, 'u_time'),
      grain: gl.getUniformLocation(program, 'u_grain'),
      colors: gl.getUniformLocation(program, 'u_colors'),
      bg: gl.getUniformLocation(program, 'u_bg'),
    }

    const bgRgb = hexToRgb(bg)
    const flatColors = new Float32Array(colors.flatMap(hexToRgb))

    let t = reduce ? STATIC_T : 0
    const draw = () => {
      gl.uniform2f(locs.res, canvas.width, canvas.height)
      gl.uniform1f(locs.time, t)
      gl.uniform1f(locs.grain, grain)
      gl.uniform3f(locs.bg, bgRgb[0], bgRgb[1], bgRgb[2])
      gl.uniform3fv(locs.colors, flatColors)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr))
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr))
      gl.viewport(0, 0, canvas.width, canvas.height)
      draw()
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()

    const cleanup = () => {
      ro.disconnect()
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    }

    if (reduce) return cleanup

    let raf = 0
    let last = 0
    let visible = true
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      t += Math.min((now - last) / 1000, 0.05) * speed
      last = now
      draw()
    }
    const sync = () => {
      const run = visible && !document.hidden
      if (run && !raf) {
        last = performance.now()
        raf = requestAnimationFrame(frame)
      } else if (!run && raf) {
        cancelAnimationFrame(raf)
        raf = 0
      }
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    }, { threshold: 0, rootMargin: '100px 0px' })
    io.observe(canvas)
    document.addEventListener('visibilitychange', sync)
    sync()

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      document.removeEventListener('visibilitychange', sync)
      cleanup()
    }
  }, [bg, colors, speed, grain, reduce])

  return <canvas ref={ref} aria-hidden="true" className={`block size-full ${className}`} />
}
