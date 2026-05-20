'use client'

import { useRef, useEffect, useCallback } from 'react'
import { useTrade } from '@/context/TradeContext'
import type { TariffValues } from '@/lib/tradeData'

const LON0 = 10
const LAT0 = 10

type Point = { x: number; y: number }

function proj(lon: number, lat: number, R: number, cx: number, cy: number): Point | null {
  const lr = ((lon - LON0) * Math.PI) / 180
  const ar = (lat * Math.PI) / 180
  const a0 = (LAT0 * Math.PI) / 180
  const cc = Math.sin(a0) * Math.sin(ar) + Math.cos(a0) * Math.cos(ar) * Math.cos(lr)
  if (cc < 0) return null
  return {
    x: cx + R * Math.cos(ar) * Math.sin(lr),
    y: cy - R * (Math.cos(a0) * Math.sin(ar) - Math.sin(a0) * Math.cos(ar) * Math.cos(lr)),
  }
}

function drawPoly(
  ctx: CanvasRenderingContext2D,
  coords: [number, number][],
  fill: string,
  opacity: number,
  R: number, cx: number, cy: number,
  stroke?: string
) {
  const pts = coords.map(([a, b]) => proj(a, b, R, cx, cy)).filter(Boolean) as Point[]
  if (pts.length < 3) return
  ctx.beginPath()
  ctx.moveTo(pts[0].x, pts[0].y)
  pts.forEach(p => ctx.lineTo(p.x, p.y))
  ctx.closePath()
  ctx.globalAlpha = opacity
  ctx.fillStyle = fill
  ctx.fill()
  if (stroke) {
    ctx.globalAlpha = opacity * 0.55
    ctx.strokeStyle = stroke
    ctx.lineWidth = 1.2
    ctx.stroke()
  }
  ctx.globalAlpha = 1
}

function drawArc(
  ctx: CanvasRenderingContext2D,
  lon1: number, lat1: number, lon2: number, lat2: number,
  color: string, dash: boolean, w: number,
  R: number, cx: number, cy: number
) {
  const pts: Point[] = []
  for (let t = 0; t <= 1; t += 0.03) {
    const p = proj(lon1 + (lon2 - lon1) * t, lat1 + (lat2 - lat1) * t, R, cx, cy)
    if (!p) continue
    const lift = Math.sin(t * Math.PI) * R * 0.1
    const dx = p.x - cx
    const dy = p.y - cy
    const d = Math.sqrt(dx * dx + dy * dy)
    if (d < 1) continue
    const sc = Math.max(0, d - lift) / d
    pts.push({ x: cx + dx * sc, y: cy + dy * sc })
  }
  if (pts.length < 2) return
  ctx.beginPath()
  ctx.moveTo(pts[0].x, pts[0].y)
  pts.forEach(p => ctx.lineTo(p.x, p.y))
  ctx.strokeStyle = color
  ctx.lineWidth = w
  if (dash) ctx.setLineDash([6, 4])
  else ctx.setLineDash([])
  ctx.stroke()
  ctx.setLineDash([])
}

function drawNode(ctx: CanvasRenderingContext2D, lon: number, lat: number, r: number, color: string, R: number, cx: number, cy: number) {
  const p = proj(lon, lat, R, cx, cy)
  if (!p) return
  ;[r + 10, r + 5].forEach((rr, i) => {
    ctx.beginPath()
    ctx.arc(p.x, p.y, rr, 0, Math.PI * 2)
    ctx.globalAlpha = [0.07, 0.16][i]
    ctx.fillStyle = color
    ctx.fill()
  })
  ctx.globalAlpha = 1
  ctx.beginPath()
  ctx.arc(p.x, p.y, r, 0, Math.PI * 2)
  ctx.fillStyle = color
  ctx.globalAlpha = 0.95
  ctx.fill()
  ctx.beginPath()
  ctx.arc(p.x, p.y, r + 4, 0, Math.PI * 2)
  ctx.strokeStyle = color
  ctx.lineWidth = 0.9
  ctx.globalAlpha = 0.35
  ctx.stroke()
  ctx.globalAlpha = 1
}

function tariffColor(v: number): { f: string; o: number } {
  if (v < 20) return { f: '#1a7060', o: 0.78 }
  if (v < 40) return { f: '#287a52', o: 0.75 }
  if (v < 60) return { f: '#c57030', o: 0.82 }
  if (v < 80) return { f: '#ba4015', o: 0.84 }
  return { f: '#8c2020', o: 0.85 }
}

function drawGlobe(ctx: CanvasRenderingContext2D, sz: number, st: TariffValues, phase: number) {
  if (sz < 50) return
  const cx = sz / 2
  const cy = sz / 2
  const R = sz * 0.425

  ctx.clearRect(0, 0, sz, sz)

  // Base sphere
  const g = ctx.createRadialGradient(cx - R * 0.25, cy - R * 0.3, R * 0.05, cx, cy, R)
  g.addColorStop(0, '#0e2744')
  g.addColorStop(0.55, '#071628')
  g.addColorStop(1, '#03090f')
  ctx.beginPath()
  ctx.arc(cx, cy, R, 0, Math.PI * 2)
  ctx.fillStyle = g
  ctx.fill()

  // Grid lines
  ctx.save()
  ctx.beginPath()
  ctx.arc(cx, cy, R, 0, Math.PI * 2)
  ctx.clip()
  ctx.globalAlpha = 0.11
  ctx.strokeStyle = '#00b4d8'
  ctx.lineWidth = 0.35
  for (const lat of [-60, -30, 0, 30, 60]) {
    const pts: Point[] = []
    for (let lo = -180; lo <= 180; lo += 3) {
      const p = proj(lo, lat, R, cx, cy)
      if (p) pts.push(p)
    }
    if (pts.length > 1) {
      ctx.beginPath()
      ctx.moveTo(pts[0].x, pts[0].y)
      pts.forEach(p => ctx.lineTo(p.x, p.y))
      ctx.stroke()
    }
  }
  for (const lo of [-120, -60, 0, 60, 120]) {
    const pts: Point[] = []
    for (let la = -90; la <= 90; la += 3) {
      const p = proj(lo, la, R, cx, cy)
      if (p) pts.push(p)
    }
    if (pts.length > 1) {
      ctx.beginPath()
      ctx.moveTo(pts[0].x, pts[0].y)
      pts.forEach(p => ctx.lineTo(p.x, p.y))
      ctx.stroke()
    }
  }
  ctx.restore()
  ctx.globalAlpha = 1

  // Continents
  ctx.save()
  ctx.beginPath()
  ctx.arc(cx, cy, R, 0, Math.PI * 2)
  ctx.clip()

  const us = tariffColor(st.cnUS)
  const cn = tariffColor(st.usCN)
  const ru = tariffColor(st.ruEU > 50 ? 85 : 40)
  const ind = tariffColor(st.inCN)
  const br = tariffColor(st.brUS)
  const eu = { f: '#00b4d8', o: 0.86 }

  // North America
  drawPoly(ctx, [[-125,49],[-85,58],[-65,48],[-75,38],[-80,30],[-84,24],[-88,20],[-80,8],[-78,14],[-82,22],[-84,28],[-90,36],[-82,44],[-72,50],[-80,54],[-100,58],[-120,40],[-124,38],[-128,44],[-122,48]], us.f, us.o, R, cx, cy)
  drawPoly(ctx, [[-140,60],[-130,58],[-124,50],[-135,60],[-145,62],[-155,70],[-140,72],[-115,70],[-95,68],[-75,70],[-60,66],[-65,62],[-75,56],[-95,60],[-115,60],[-130,62],[-140,60]], '#b06025', 0.64, R, cx, cy)
  drawPoly(ctx, [[-55,70],[-45,66],[-40,70],[-40,76],[-45,80],[-55,82],[-68,72],[-55,70]], '#0d3a5e', 0.5, R, cx, cy)
  drawPoly(ctx, [[-117,32],[-104,20],[-88,16],[-80,8],[-78,12],[-86,16],[-96,20],[-108,28],[-114,32]], '#9a5018', 0.64, R, cx, cy)
  // South America
  drawPoly(ctx, [[-80,10],[-68,-8],[-56,-20],[-48,-28],[-52,-32],[-56,-42],[-68,-56],[-48,-40],[-34,-4],[-36,0],[-44,6],[-60,6],[-72,10],[-80,10]], br.f, br.o, R, cx, cy)

  // Europe
  drawPoly(ctx, [[-10,36],[14,36],[26,40],[28,44],[24,52],[16,58],[8,54],[0,48],[-6,42],[-8,38],[-10,36]], eu.f, eu.o, R, cx, cy, '#00d8ff')
  drawPoly(ctx, [[-10,36],[-4,44],[-2,44],[0,40],[-6,36],[-10,36]], eu.f, eu.o, R, cx, cy)
  drawPoly(ctx, [[-6,50],[2,52],[2,56],[-4,58],[-6,54],[-6,50]], '#0099bb', 0.72, R, cx, cy)
  drawPoly(ctx, [[4,56],[16,58],[26,66],[18,70],[10,62],[4,56]], '#007a9a', 0.65, R, cx, cy)

  // Russia
  drawPoly(ctx, [[28,56],[70,58],[120,48],[135,46],[140,56],[100,60],[70,60],[40,60],[28,56]], ru.f, ru.o, R, cx, cy)
  drawPoly(ctx, [[28,58],[60,72],[100,70],[140,66],[160,68],[160,60],[140,60],[100,62],[60,62],[40,60],[28,58]], '#7a1818', ru.o * 0.9, R, cx, cy)

  // Middle East / Africa
  drawPoly(ctx, [[36,36],[48,36],[58,24],[54,20],[44,22],[36,32],[36,36]], '#9a5012', 0.65, R, cx, cy)
  drawPoly(ctx, [[-6,36],[20,36],[36,20],[28,8],[10,8],[0,14],[-6,22],[-6,36]], '#6a4828', 0.68, R, cx, cy)
  drawPoly(ctx, [[0,14],[36,20],[38,24],[42,-4],[28,-28],[14,-28],[4,-2],[0,14]], '#5a3818', 0.7, R, cx, cy)
  drawPoly(ctx, [[18,-34],[28,-28],[34,-20],[28,-34],[20,-36],[18,-34]], '#4a2810', 0.65, R, cx, cy)

  // Asia
  drawPoly(ctx, [[68,38],[76,30],[80,18],[76,8],[72,14],[66,26],[64,30],[68,38]], ind.f, ind.o, R, cx, cy)
  drawPoly(ctx, [[98,22],[106,14],[102,6],[100,4],[102,10],[98,20],[98,22]], '#1e6845', 0.68, R, cx, cy)
  drawPoly(ctx, [[76,38],[92,36],[100,30],[108,24],[116,20],[122,26],[116,36],[104,40],[88,40],[76,38]], cn.f, cn.o, R, cx, cy, cn.o > 0.82 ? '#e63946' : undefined)
  drawPoly(ctx, [[130,32],[134,36],[136,38],[133,40],[130,36],[130,32]], '#1a5e8a', 0.72, R, cx, cy)
  drawPoly(ctx, [[114,-22],[126,-18],[140,-16],[144,-20],[150,-28],[148,-32],[140,-38],[128,-34],[114,-24]], '#3a5e18', 0.68, R, cx, cy)

  ctx.restore()

  // Trade route arcs
  ctx.save()
  ctx.beginPath()
  ctx.arc(cx, cy, R, 0, Math.PI * 2)
  ctx.clip()

  const useuOk = st.euUS < 55 && st.usCN < 65
  const cneuOk = st.usCN < 30 && st.cnUS < 30
  const reroute = st.usCN > 45 || st.cnUS > 45

  ctx.globalAlpha = useuOk ? 0.85 : 0.38
  drawArc(ctx, -80, 40, 10, 50, useuOk ? '#00b4d8' : '#888', false, 2.2, R, cx, cy)
  ctx.globalAlpha = cneuOk ? 0.78 : 0.35
  drawArc(ctx, 110, 30, 10, 50, cneuOk ? '#57cc99' : '#e63946', false, 2.0, R, cx, cy)
  if (reroute) {
    ctx.globalAlpha = 0.68
    drawArc(ctx, -80, 38, 76, 22, '#f4a261', true, 1.8, R, cx, cy)
    ctx.globalAlpha = 0.5
    drawArc(ctx, 76, 22, 110, 30, '#f4a261', true, 1.5, R, cx, cy)
  }
  ctx.globalAlpha = 0.55
  drawArc(ctx, -52, -15, 10, 50, '#57cc99', false, 1.4, R, cx, cy)
  ctx.globalAlpha = 0.4
  drawArc(ctx, -2, 52, 76, 22, '#57cc99', false, 1.2, R, cx, cy)
  ctx.globalAlpha = 1

  // Animated travel dots
  const animDot = (lon1: number, lat1: number, lon2: number, lat2: number, color: string, offset = 0) => {
    const t = (phase + offset) % 1
    const lon = lon1 + (lon2 - lon1) * t
    const lat = lat1 + (lat2 - lat1) * t
    const lift = Math.sin(t * Math.PI) * R * 0.1
    const p = proj(lon, lat, R, cx, cy)
    if (!p) return
    const dx = p.x - cx
    const dy = p.y - cy
    const d = Math.sqrt(dx * dx + dy * dy)
    if (d < 1) return
    const sc = Math.max(0, d - lift) / d
    ctx.beginPath()
    ctx.arc(cx + dx * sc, cy + dy * sc, 5, 0, Math.PI * 2)
    ctx.fillStyle = color
    ctx.globalAlpha = 0.95
    ctx.fill()
    ctx.globalAlpha = 1
  }

  animDot(-80, 40, 10, 50, '#00b4d8')
  if (reroute) animDot(-80, 38, 76, 22, '#f4a261', 0.5)

  ctx.restore()

  // Country nodes
  ctx.save()
  ctx.beginPath()
  ctx.arc(cx, cy, R, 0, Math.PI * 2)
  ctx.clip()
  drawNode(ctx, -80, 40, 5.5, '#00b4d8', R, cx, cy)
  drawNode(ctx, 10, 50, 7, '#00b4d8', R, cx, cy)
  drawNode(ctx, 110, 30, 5.5, st.usCN > 60 ? '#e63946' : '#f4a261', R, cx, cy)
  drawNode(ctx, 76, 22, 4.5, '#57cc99', R, cx, cy)
  drawNode(ctx, -52, -15, 4, '#57cc99', R, cx, cy)
  drawNode(ctx, -2, 52, 3.5, '#00b4d8', R, cx, cy)
  ctx.restore()

  // Atmosphere glow
  const atm = ctx.createRadialGradient(cx, cy, R - 4, cx, cy, R + 18)
  atm.addColorStop(0, 'rgba(0,180,216,.16)')
  atm.addColorStop(0.5, 'rgba(0,180,216,.07)')
  atm.addColorStop(1, 'transparent')
  ctx.beginPath()
  ctx.arc(cx, cy, R + 18, 0, Math.PI * 2)
  ctx.fillStyle = atm
  ctx.fill()

  const sh = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.32, 5, cx - R * 0.2, cy - R * 0.2, R * 0.8)
  sh.addColorStop(0, 'rgba(140,220,255,.07)')
  sh.addColorStop(1, 'transparent')
  ctx.beginPath()
  ctx.arc(cx, cy, R, 0, Math.PI * 2)
  ctx.fillStyle = sh
  ctx.fill()

  ctx.beginPath()
  ctx.arc(cx, cy, R, 0, Math.PI * 2)
  ctx.strokeStyle = 'rgba(0,180,216,.22)'
  ctx.lineWidth = 1.5
  ctx.stroke()
}

export default function Globe() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const { state } = useTrade()
  const stateRef = useRef(state)
  const phaseRef = useRef(0)
  const frameRef = useRef<number>(0)

  useEffect(() => {
    stateRef.current = state
  }, [state])

  const sizeCanvas = useCallback(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return
    const s = Math.max(100, Math.min(wrap.clientWidth, wrap.clientHeight, 530))
    canvas.width = s
    canvas.height = s
  }, [])

  useEffect(() => {
    sizeCanvas()
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const loop = () => {
      phaseRef.current = (phaseRef.current + 0.012) % 1
      drawGlobe(ctx, canvas.width, stateRef.current, phaseRef.current)
      frameRef.current = requestAnimationFrame(loop)
    }

    frameRef.current = requestAnimationFrame(loop)

    const ro = new ResizeObserver(sizeCanvas)
    if (wrapRef.current) ro.observe(wrapRef.current)

    return () => {
      cancelAnimationFrame(frameRef.current)
      ro.disconnect()
    }
  }, [sizeCanvas])

  return (
    <div ref={wrapRef} className="globe-wrap" style={{ width: '100%', height: '100%' }}>
      <canvas ref={canvasRef} id="globeCanvas" />
    </div>
  )
}
