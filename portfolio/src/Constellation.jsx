import { useEffect, useRef } from 'react'
import { createSky } from './sky.js'

const chart = {
  'C++': [0.06, 0.72], PHP: [0.3, 0.9], Laravel: [0.5, 0.64], SQL: [0.36, 0.36],
  TypeScript: [0.66, 0.28], JavaScript: [0.92, 0.52], React: [0.76, 0.06],
}
const narrowChart = {
  'C++': [0.06, 0.52], PHP: [0.22, 0.9], Laravel: [0.46, 0.62], SQL: [0.24, 0.14],
  TypeScript: [0.68, 0.32], JavaScript: [0.88, 0.82], React: [0.9, 0.08],
}
const chartLines = [
  ['C++', 'PHP'], ['PHP', 'Laravel'], ['Laravel', 'SQL'], ['SQL', 'C++'],
  ['SQL', 'TypeScript'], ['TypeScript', 'React'], ['TypeScript', 'JavaScript'], ['JavaScript', 'React'],
]

const mix = (a, b, t) => a + (b - a) * t
const rgb = hex => hex.trim().match(/\w\w/g).map(h => parseInt(h, 16))
const rgba = (hex, alpha) => `rgba(${rgb(hex).join(',')},${alpha})`

function sprite(size, paint) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  paint(c.getContext('2d'), size / 2)
  return c
}

const glowSprite = colour => sprite(128, (g, r) => {
  const light = g.createRadialGradient(r, r, 0, r, r, r)
  light.addColorStop(0, rgba(colour, 1))
  light.addColorStop(0.1, rgba(colour, 0.7))
  light.addColorStop(0.28, rgba(colour, 0.22))
  light.addColorStop(0.55, rgba(colour, 0.05))
  light.addColorStop(1, rgba(colour, 0))
  g.fillStyle = light
  g.fillRect(0, 0, r * 2, r * 2)
})

const streakSprite = colour => sprite(256, (g, r) => {
  g.setTransform(1, 0, 0, 1 / 16, 0, r - r / 16)
  const light = g.createRadialGradient(r, r, 0, r, r, r)
  light.addColorStop(0, 'rgba(255,255,255,1)')
  light.addColorStop(0.16, rgba(colour, 0.68))
  light.addColorStop(1, rgba(colour, 0))
  g.fillStyle = light
  g.fillRect(0, 0, r * 2, r * 2)
})

const coreSprite = () => sprite(32, (g, r) => {
  const light = g.createRadialGradient(r, r, 0, r, r, r)
  light.addColorStop(0, 'rgba(255,255,255,1)')
  light.addColorStop(0.4, 'rgba(255,255,255,0.85)')
  light.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = light
  g.fillRect(0, 0, r * 2, r * 2)
})

export default function Constellation({ technologies, still, selectedTech, onSelectTech, headerRef, skyRef }) {
  const canvasRef = useRef(null)
  const selectedRef = useRef(selectedTech)
  const onSelectRef = useRef(onSelectTech)
  const redrawRef = useRef(null)
  selectedRef.current = selectedTech
  onSelectRef.current = onSelectTech

  useEffect(() => {
    const canvas = canvasRef.current
    const header = headerRef.current
    const skyCanvas = skyRef.current
    if(!canvas || !header || !skyCanvas) return
    const ctx = canvas.getContext('2d')
    const css = getComputedStyle(document.documentElement)
    const colour = key => css.getPropertyValue(`--${key}`).trim()
    const bright = { server: colour('lilac'), browser: colour('mint') }
    const sprites = {
      server: { glow: glowSprite(bright.server), streak: streakSprite(bright.server) },
      browser: { glow: glowSprite(bright.browser), streak: streakSprite(bright.browser) },
    }
    const core = coreSprite()
    const stars = technologies.map(t => ({ ...t, x: 0, y: 0 }))
    const starOf = name => stars.find(s => s.name === name)

    let width = 0, height = 0, hovered = null
    let frameId = 0, running = false, visible = true
    let elapsed = 0, lastTime = 0, nextMeteor = 900
    let meteors = []

    let sky = null
    const renderNow = () => {
      sky?.draw(elapsed, still)
      drawOverlay()
    }
    sky = createSky(skyCanvas, renderNow)

    function placeStars() {
      const wide = width > 760
      const nav = header.querySelector('nav')
      const title = header.querySelector('h1')
      const left = wide ? width * 0.54 : 28
      const right = width - (wide ? 96 : 36)
      const top = (nav ? nav.offsetTop + nav.offsetHeight : 40) + (wide ? 36 : 28)
      const bottom = wide ? height * 0.56 : Math.max(top + 140, (title ? title.offsetTop : height * 0.45) - 36)
      const map = wide ? chart : narrowChart
      for(const star of stars) {
        const [cx, cy] = map[star.name]
        star.x = mix(left, right, cx)
        star.y = mix(top, bottom, cy)
      }
    }

    function resize() {
      const ratio = Math.min(devicePixelRatio || 1, 2)
      width = header.clientWidth
      height = header.clientHeight
      canvas.width = Math.max(1, Math.round(width * ratio))
      canvas.height = Math.max(1, Math.round(height * ratio))
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      sky?.resize(width, height)
      placeStars()
      renderNow()
    }

    function spawnMeteor() {
      const side = Math.random() < 0.5 ? 'server' : 'browser'
      const angle = (22 + Math.random() * 14) * (Math.PI / 180)
      const speed = 0.28 + Math.random() * 0.2 // px per ms
      const startX = width * (0.25 + Math.random() * 0.72)
      const startY = height * (0.04 + Math.random() * 0.24)
      meteors.push({
        x: startX, y: startY,
        vx: -Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1100 + Math.random() * 700,
        age: 0,
        length: 90 + Math.random() * 80,
        side,
      })
    }

    function drawStar(x, y, size, side, power, active) {
      ctx.globalAlpha = Math.min(1, power)
      ctx.globalCompositeOperation = 'screen'
      const glow = size * (active ? 19 : 15) * (0.75 + 0.25 * power)
      ctx.drawImage(sprites[side].glow, x - glow / 2, y - glow / 2, glow, glow)
      const len = size * (active ? 38 : 30) * power, thick = size * 1.9
      ctx.drawImage(sprites[side].streak, x - len / 2, y - thick / 2, len, thick)
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(Math.PI / 2)
      ctx.drawImage(sprites[side].streak, -len * 0.16, -thick / 2, len * 0.32, thick)
      ctx.restore()
      ctx.globalCompositeOperation = 'lighter'
      ctx.drawImage(core, x - size * 1.5, y - size * 1.5, size * 3, size * 3)
      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = 1
    }

    function drawMeteors() {
      for(const m of meteors) {
        const p = m.age / m.life
        const alpha = Math.sin(p * Math.PI) * 0.85
        if(alpha <= 0.01) continue
        const mag = Math.hypot(m.vx, m.vy)
        const tx = m.x - (m.vx / mag) * m.length * Math.min(1, p * 3)
        const ty = m.y - (m.vy / mag) * m.length * Math.min(1, p * 3)
        const col = bright[m.side]

        // soft cloud illumination under passing meteor
        ctx.globalCompositeOperation = 'screen'
        ctx.globalAlpha = alpha * 0.38
        ctx.drawImage(sprites[m.side].glow, m.x - 58, m.y - 58, 116, 116)

        // tapered fading trail
        const trail = ctx.createLinearGradient(tx, ty, m.x, m.y)
        trail.addColorStop(0, rgba(col, 0))
        trail.addColorStop(0.65, rgba(col, alpha * 0.45))
        trail.addColorStop(1, `rgba(255,255,255,${alpha.toFixed(3)})`)
        ctx.globalCompositeOperation = 'source-over'
        ctx.globalAlpha = 1
        ctx.strokeStyle = trail
        ctx.lineWidth = 1.6
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(tx, ty)
        ctx.lineTo(m.x, m.y)
        ctx.stroke()

        ctx.globalCompositeOperation = 'lighter'
        ctx.globalAlpha = alpha
        ctx.drawImage(core, m.x - 6, m.y - 6, 12, 12)
        ctx.globalCompositeOperation = 'source-over'
        ctx.globalAlpha = 1
      }
    }

    function drawOverlay() {
      ctx.clearRect(0, 0, width, height)
      if(!still) drawMeteors()

      const active = selectedRef.current
      const wide = width > 760

      ctx.strokeStyle = 'rgba(253, 253, 252, 0.24)'
      ctx.lineWidth = 1
      for(const [aName, bName] of chartLines) {
        const a = starOf(aName), b = starOf(bName)
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      }

      for(const [i, star] of stars.entries()) {
        const isSelected = active === star.name
        const isHovered = hovered === star.name
        const dimmed = active && !isSelected
        const twinkle = still ? 0.95 : 0.86 + 0.14 * Math.sin(elapsed / 380 + i * 2.1) * Math.sin(elapsed / 610 + i)
        const power = (dimmed ? 0.45 : 1) * twinkle + (isSelected || isHovered ? 0.25 : 0)
        drawStar(star.x, star.y, wide ? 7.5 : 5.5, star.side, power, isSelected || isHovered)

        ctx.globalAlpha = dimmed ? 0.55 : 1
        ctx.fillStyle = '#fdfdfc'
        ctx.font = `${isSelected ? 700 : 600} ${wide ? 15 : 13}px system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`
        ctx.textBaseline = 'middle'
        const flip = star.x > (wide ? width - 130 : width * 0.58)
        ctx.textAlign = flip ? 'right' : 'left'
        ctx.fillText(star.name, star.x + (flip ? -18 : 18), star.y + 1)
      }
      ctx.globalAlpha = 1
    }

    function hitStar(clientX, clientY) {
      const rect = canvas.getBoundingClientRect()
      const x = clientX - rect.left, y = clientY - rect.top
      const hitRadius = width > 760 ? 34 : 28
      let best = null, bestDist = hitRadius
      for(const star of stars) {
        const d = Math.hypot(star.x - x, star.y - y)
        if(d < bestDist) { bestDist = d; best = star.name }
      }
      return best
    }

    function onMove(e) {
      const hit = hitStar(e.clientX, e.clientY)
      if(hit !== hovered) {
        hovered = hit
        canvas.style.cursor = hit ? 'pointer' : ''
        if(!running) drawOverlay()
      }
    }

    function onLeave() {
      if(hovered) {
        hovered = null
        canvas.style.cursor = ''
        if(!running) drawOverlay()
      }
    }

    function onClick(e) {
      const hit = hitStar(e.clientX, e.clientY)
      if(hit) onSelectRef.current(hit)
    }

    function tick(now) {
      if(!running) return
      const dt = lastTime ? Math.min(50, now - lastTime) : 16
      lastTime = now
      elapsed += dt

      nextMeteor -= dt
      if(nextMeteor <= 0 && meteors.length < 3) {
        spawnMeteor()
        nextMeteor = 1400 + Math.random() * 1800
      }
      for(const m of meteors) {
        m.x += m.vx * dt
        m.y += m.vy * dt
        m.age += dt
      }
      meteors = meteors.filter(m => m.age < m.life && m.x > -140 && m.y < height + 80)

      sky?.draw(elapsed, false)
      drawOverlay()
      frameId = requestAnimationFrame(tick)
    }

    function syncLoop() {
      const shouldRun = !still && visible && !document.hidden
      if(shouldRun && !running) {
        running = true
        lastTime = 0
        frameId = requestAnimationFrame(tick)
      } else if(!shouldRun && running) {
        running = false
        cancelAnimationFrame(frameId)
      }
    }

    const onVisibility = () => syncLoop()
    const io = new IntersectionObserver(entries => {
      visible = entries[0]?.isIntersecting ?? true
      syncLoop()
    }, { threshold: 0.01 })
    const ro = new ResizeObserver(resize)

    io.observe(header)
    ro.observe(header)
    document.addEventListener('visibilitychange', onVisibility)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerleave', onLeave)
    canvas.addEventListener('click', onClick)

    redrawRef.current = drawOverlay
    resize()
    syncLoop()

    return () => {
      redrawRef.current = null
      running = false
      cancelAnimationFrame(frameId)
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
      canvas.removeEventListener('click', onClick)
    }
  }, [technologies, still, headerRef, skyRef])

  useEffect(() => {
    redrawRef.current?.()
  }, [selectedTech])

  return <canvas ref={canvasRef} className="constellation" aria-hidden="true" />
}
