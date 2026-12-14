import { useEffect, useRef } from 'react'
import { createSky } from './sky.js'

// where each technology sits in its constellation, 0..1 inside the free part of the sky.
// the narrow one is flatter, so the names do not run into each other
const chart = {
  'C++': [0.06, 0.72], PHP: [0.3, 0.9], Laravel: [0.5, 0.64], SQL: [0.36, 0.38],
  TypeScript: [0.66, 0.3], JavaScript: [0.94, 0.5], React: [0.76, 0.04],
}
const narrowChart = {
  'C++': [0, 0.5], PHP: [0.2, 0.95], Laravel: [0.42, 0.6], SQL: [0.22, 0.12],
  TypeScript: [0.7, 0.32], JavaScript: [0.88, 0.85], React: [0.95, 0],
}
const chartLines = [['C++', 'PHP'], ['PHP', 'Laravel'], ['Laravel', 'SQL'], ['SQL', 'C++'], ['SQL', 'TypeScript'], ['TypeScript', 'React'], ['TypeScript', 'JavaScript'], ['JavaScript', 'React']]

const skyTrail = 1000, pageTrail = 350, holeLife = 2600, returnDelay = 750, wordFlash = 900, burstLife = 800 // ms
const clamp01 = v => Math.min(1, Math.max(0, v))
const mix = (a, b, t) => a + (b - a) * t
const easeOut = t => 1 - (1 - t) ** 3
const fall = t => 0.15 * t + 0.85 * t * t // a falling star speeds up
const rgb = hex => hex.trim().match(/\w\w/g).map(h => parseInt(h, 16))
const rgba = (hex, alpha) => `rgba(${rgb(hex).join(',')},${alpha})`

function sprite(size, paint) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  paint(canvas.getContext('2d'), size / 2)
  return canvas
}

// light falls off fast from the core, like a lens sees a star
const glowSprite = colour => sprite(128, (g, r) => {
  const light = g.createRadialGradient(r, r, 0, r, r, r)
  light.addColorStop(0, rgba(colour, 1)); light.addColorStop(0.08, rgba(colour, 0.75)); light.addColorStop(0.22, rgba(colour, 0.22))
  light.addColorStop(0.5, rgba(colour, 0.06)); light.addColorStop(1, rgba(colour, 0))
  g.fillStyle = light; g.fillRect(0, 0, r * 2, r * 2)
})

// the long thin streak through a bright star, squashed circle 16 times flatter than wide
const streakSprite = colour => sprite(256, (g, r) => {
  g.setTransform(1, 0, 0, 1 / 16, 0, r - r / 16)
  const light = g.createRadialGradient(r, r, 0, r, r, r)
  light.addColorStop(0, 'rgba(255,255,255,1)'); light.addColorStop(0.15, rgba(colour, 0.7)); light.addColorStop(1, rgba(colour, 0))
  g.fillStyle = light; g.fillRect(0, 0, r * 2, r * 2)
})

const coreSprite = () => sprite(32, (g, r) => {
  const light = g.createRadialGradient(r, r, 0, r, r, r)
  light.addColorStop(0, 'rgba(255,255,255,1)'); light.addColorStop(0.4, 'rgba(255,255,255,0.85)'); light.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = light; g.fillRect(0, 0, r * 2, r * 2)
})

const puffSprite = () => sprite(64, (g, r) => {
  const cloud = g.createRadialGradient(r, r, 0, r, r, r)
  cloud.addColorStop(0, 'rgba(255,240,236,0.9)'); cloud.addColorStop(0.6, 'rgba(250,226,230,0.35)'); cloud.addColorStop(1, 'rgba(250,226,230,0)')
  g.fillStyle = cloud; g.fillRect(0, 0, r * 2, r * 2)
})

// the stars are the technologies. scroll to a project and each of its stars sweeps over to its column,
// drops straight down through the clouds and hits its name, which takes its colour. then the star flies home.
// scroll back up past the project and the names give their stars back to the sky
export default function Constellation({ technologies, projects, still, onSlow, skyRef }) {
  const ref = useRef(null), backRef = useRef(null)

  useEffect(() => {
    const canvas = ref.current, ctx = canvas.getContext('2d'), back = backRef.current.getContext('2d')
    const header = document.querySelector('header'), name = header.querySelector('h1'), nav = header.querySelector('nav'), intro = header.querySelector('.intro')
    const css = getComputedStyle(document.documentElement)
    const colour = key => css.getPropertyValue(`--${key}`).trim()
    const sides = ['server', 'browser']
    const bright = { server: colour('lilac'), browser: colour('mint') }, deep = { server: colour('lilac-ink'), browser: colour('mint-ink') }
    const sprites = Object.fromEntries(sides.map(side => [side, {
      glow: glowSprite(bright[side]), streak: streakSprite(bright[side]), pageGlow: glowSprite(deep[side]), pageStreak: streakSprite(deep[side]),
    }]))
    const core = coreSprite(), puff = puffSprite()
    const paper = rgb(colour('paper'))
    const sky = createSky(skyRef.current)
    const rows = projects.map(p => {
      const element = document.getElementById(p.id)
      return { element, line: element.querySelector('.stack'), words: [...element.querySelectorAll('.stack b')], landed: false }
    })
    const stars = technologies.map(t => ({ ...t, x: 0, y: 0, away: 0, pulse: -1e4 }))
    const starOf = name => stars.find(s => s.name === name)
    let width = 0, height = 0, band = 0, heroDeck = 0, deck = 0, cloudBottom = 0, settle = 0, nextLanding = 0, now = 0, frameId = 0, skyDrawn = { at: -1e4, top: 0 }
    let flights = [], sparks = [], puffs = [], flashes = [], bursts = [], holes = [], wordHits = [], frameTimes = []

    function resize() {
      const ratio = Math.min(devicePixelRatio, 2)
      width = innerWidth; height = innerHeight
      for(const g of [ctx, back]) {
        g.canvas.width = width * ratio; g.canvas.height = height * ratio
        g.setTransform(ratio, 0, 0, ratio, 0, 0)
      }
      band = parseFloat(css.getPropertyValue('--band')) * (width > 760 ? 1 : 0.8)
      heroDeck = parseFloat(getComputedStyle(header).paddingBottom) * 0.7 //the clouds, domes included, fill the padding under the text
      header.style.top = still ? '' : `${band - header.offsetHeight}px` //sticks with only its bottom strip showing
      sky?.resize(width, header.offsetHeight)
      skyDrawn.at = -1e4 //resizing cleared it
      frame(now)
    }

    // the stars sit in the free sky: right half on wide screens, above the name on narrow ones.
    // while the header scrolls away they gather in a row in its bottom strip, left of the legend
    const rowEnds = () => width > 760 ? [70, Math.min(width - 420, 970)] : [30, width - 30]
    function placeStars(box) {
      const wide = width > 760, [first, last] = rowEnds()
      const left = wide ? width * 0.56 : 28, right = width - (wide ? 110 : 36)
      const top = box.top + nav.offsetTop + nav.offsetHeight + 40
      const bottom = box.top + (wide ? header.offsetHeight - heroDeck - 60 : name.offsetTop - 50)
      stars.forEach((star, i) => {
        const [cx, cy] = (wide ? chart : narrowChart)[star.name]
        const rowX = mix(first, last, i / (stars.length - 1))
        star.x = mix(mix(left, right, cx), rowX, settle)
        star.y = mix(mix(top, bottom, cy), box.bottom - band + (wide ? 30 : 58), settle) //the strip is the bottom of the header, on phones the legend is above the stars
      })
    }

    function frame(time) {
      now = time
      const box = header.getBoundingClientRect()
      // nothing moves into the strip before the text above it is gone, so the stars never cross the text
      const textGone = 40 - intro.getBoundingClientRect().bottom, rest = header.offsetHeight - band - intro.offsetTop - intro.offsetHeight + 40
      settle = still ? 0 : easeOut(clamp01(textGone / Math.max(120, rest)))
      deck = mix(heroDeck, band * 0.45, settle)
      cloudBottom = box.bottom - deck * 0.3 //below this a star is over paper, not sky
      placeStars(box)
      if(!still) checkRows()
      holes = holes.filter(h => now - h.born < holeLife)
      // the clouds drift slowly, 20 frames a second is plenty unless the page moved or a hole is healing
      if(box.top !== skyDrawn.top || holes.length || now - skyDrawn.at > 50 || still) {
        skyDrawn = { at: now, top: box.top }
        drawSky(box)
      }
      ctx.clearRect(0, 0, width, height); back.clearRect(0, 0, width, height)
      drawChart()
      flights.forEach(f => moveFlight(f, box))
      flights = flights.filter(f => !f.done || now - f.end < skyTrail)
      flights.forEach(drawTrail)
      flights.forEach(drawHead)
      drawPuffs(); drawFlashes(); drawBursts(); drawSparks(); flashWords()
    }

    //region the sky

    function drawSky(box) {
      sky?.draw({
        time: now, deck, night: settle, visibleTop: -box.top, visibleBottom: height - box.top,
        holes: holes.map(h => ({ x: h.x, y: h.y, radius: deck * (0.25 + 0.5 * easeOut(clamp01((now - h.born) / 500))), strength: (1 - (now - h.born) / holeLife) ** 2 })),
      })
    }

    function drawChart() {
      const fade = 1 - settle
      ctx.strokeStyle = `rgb(${paper})`; ctx.lineWidth = 1
      ctx.globalAlpha = 0.28 * fade
      if(fade > 0) for(const [a, b] of chartLines.map(pair => pair.map(starOf))) {
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
      }
      for(const [i, star] of stars.entries()) {
        const twinkle = 0.85 + 0.15 * Math.sin(now / 370 + i * 2.1) * Math.sin(now / 590 + i)
        const pulse = Math.max(0, 1 - (now - star.pulse) / 700)
        const power = (star.away ? 0.25 : 1) * twinkle + pulse * 0.9
        drawStar(star.x, star.y, width > 760 ? 8 : 6, star.side, power)
        drawLabel(star)
      }
      ctx.globalAlpha = 1
    }

    function drawStar(x, y, size, side, power) {
      ctx.globalAlpha = Math.min(1, power)
      ctx.globalCompositeOperation = 'screen' //light only ever adds
      const glow = size * 16 * (0.7 + 0.3 * power)
      ctx.drawImage(sprites[side].glow, x - glow / 2, y - glow / 2, glow, glow)
      const length = size * 36 * power, thickness = size * 2
      ctx.drawImage(sprites[side].streak, x - length / 2, y - thickness / 2, length, thickness)
      ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 2)
      ctx.drawImage(sprites[side].streak, -length * 0.18, -thickness / 2, length * 0.36, thickness)
      ctx.restore()
      ctx.globalCompositeOperation = 'lighter'
      ctx.drawImage(core, x - size * 1.5, y - size * 1.5, size * 3, size * 3)
      ctx.globalCompositeOperation = 'source-over'
    }

    function drawLabel(star) {
      const wide = width > 760
      const [first, last] = rowEnds(), roomy = (last - first) / (stars.length - 1) > 130 //otherwise the names in the row run into each other
      if(!roomy && settle > 0.5) return
      ctx.globalAlpha = (star.away ? 0.4 : 1) * (roomy ? 1 : 1 - settle * 2)
      ctx.fillStyle = `rgb(${paper})`
      ctx.font = `600 ${wide ? 16 : 14}px system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`
      ctx.textBaseline = 'middle'
      const flip = star.x > (wide ? width - 120 : width * 0.55) //no room on the right, name goes left of the star
      ctx.textAlign = flip ? 'right' : 'left'
      ctx.fillText(star.name, star.x + (flip ? -1 : 1) * (settle > 0.5 ? 14 : 20), star.y + 1)
      ctx.globalAlpha = 1
    }

    //endregion
    //region projects

    // a project's stars fall once its line of names is well on screen and the stars are home in the strip.
    // they go home again once it drops below. projects landing close together take turns
    function checkRows() {
      const fromTop = rows.map(row => ({ row, top: row.line.getBoundingClientRect().top })).sort((a, b) => a.top - b.top)
      for(const { row, top } of fromTop) {
        const seen = top > band && top < height
        if(!row.landed && top < height * 0.78 && settle > 0.9) land(row, seen)
        else if(row.landed && top > height * 0.88) lift(row, seen)
      }
    }

    function land(row, animate) {
      const start = Math.max(now, nextLanding)
      row.landed = true
      if(animate) nextLanding = start + 650
      row.words.forEach((word, k) => {
        if(animate) flights.push({ word, row, star: starOf(word.dataset.tech), down: true, start: start + k * 140, trail: [] })
        else word.classList.add('lit')
      })
    }

    function lift(row, animate) {
      row.landed = false
      flights = flights.filter(f => {
        const keep = f.row !== row || f.done || (!f.down && f.duration) //stars still on their way down just stop
        if(!keep && f.duration) f.star.away--
        return keep
      })
      row.words.forEach((word, k) => {
        if(animate && word.classList.contains('lit')) flights.push({ word, row, star: starOf(word.dataset.tech), down: false, start: now + k * 90, trail: [] })
        word.classList.remove('lit')
      })
    }

    const wordSpot = word => {
      const box = word.getBoundingClientRect()
      return { x: box.left + box.width / 2, y: box.top + box.height / 2 }
    }

    // the sweep over to the column happens up in the sky, under the row of stars and their names.
    // below the clouds the way is straight down. how far across depends only on the height,
    // so the path is the same curve going down and coming home
    function moveFlight(f, box) {
      if(now < f.start || f.done) return
      const star = f.star, spot = wordSpot(f.word), surface = box.bottom - deck * 0.62
      if(!f.duration) {
        f.duration = Math.min(1500, 650 + (Math.abs(spot.x - star.x) * 0.3 + Math.abs(spot.y - star.y)) * 0.45)
        star.away++
      }
      const t = clamp01((now - f.start) / f.duration)
      const y = f.down ? mix(star.y, spot.y, fall(t)) : mix(spot.y, star.y, easeOut(t))
      const up = clamp01((surface - y) / Math.max(1, surface - star.y) / 0.6), across = up * up * (3 - 2 * up)
      const head = { x: mix(spot.x, star.x, across), y }
      if(f.head && (f.head.y - surface) * (head.y - surface) < 0) punch(head.x, surface, box, f.star.side) //through the clouds
      f.head = head
      f.trail.push({ x: head.x, y: head.y, at: now }) //in the air in front of the page, so it stays put when the page scrolls
      if(t < 1) return
      f.done = true; f.end = now; star.away--
      if(f.down) hit(f, spot)
      else star.pulse = now
    }

    // the hit: a burst of light behind the name, which takes the star's colour, sparks fly, then the star goes home
    function hit(f, spot) {
      const side = f.star.side, y = spot.y + scrollY
      f.word.classList.add('lit')
      wordHits.push({ word: f.word, side, at: now })
      bursts.push({ x: spot.x, y, side, at: now })
      for(let n = 0; n < 16; n++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.5, speed = 0.25 + Math.random() * 0.45 // px per ms
        sparks.push({ x: spot.x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, at: now, life: 220 + Math.random() * 280, side, last: now })
      }
      flights.push({ word: f.word, row: f.row, star: f.star, down: false, start: now + returnDelay, trail: [] })
    }

    function punch(x, y, box, side) {
      holes.push({ x, y: y - box.top + deck * 0.1, born: now })
      flashes.push({ x, y: y + scrollY, side, at: now })
      for(let n = 0; n < 8; n++) {
        const angle = Math.random() * Math.PI * 2, speed = 0.04 + Math.random() * 0.12
        puffs.push({ x, y: y + scrollY, vx: Math.cos(angle) * speed * 1.6, vy: Math.sin(angle) * speed - 0.03, size: 14 + Math.random() * 20, at: now })
      }
    }

    //endregion
    //region drawing what moves

    const onPage = y => y > cloudBottom

    // the trail stays where the star passed and fades from its end. over the page it is thin and gone quickly,
    // so it never sits on the text
    function drawTrail(f) {
      const strength = f.down ? 1 : 0.5 //the way home is quieter than the fall
      f.trail = f.trail.filter(p => now - p.at < skyTrail)
      ctx.lineCap = 'butt' //round ends would pile up into beads where the pieces meet
      for(let i = 1; i < f.trail.length; i++) {
        const a = f.trail[i - 1], b = f.trail[i], page = onPage(b.y)
        const fade = clamp01(1 - (now - b.at) / (page ? pageTrail : skyTrail)) ** 2 * strength
        if(!fade) continue
        ctx.strokeStyle = page ? deep[f.star.side] : bright[f.star.side]
        ctx.globalAlpha = fade * (page ? 0.12 : 0.35); ctx.lineWidth = (page ? 4 : 7) * fade + 1
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
        ctx.strokeStyle = page ? deep[f.star.side] : '#fff'
        ctx.globalAlpha = fade * (page ? 0.5 : 1); ctx.lineWidth = (page ? 1 : 1.4) * fade + 0.4
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
      }
      ctx.globalAlpha = 1
    }

    // the head is stretched along its way, faster means longer
    function drawHead(f) {
      if(f.done || !f.head || f.trail.length < 2) return
      const before = f.trail.at(-2), head = f.head
      const angle = Math.atan2(head.y - before.y, head.x - before.x), speed = Math.hypot(head.y - before.y, head.x - before.x)
      const side = f.star.side, page = onPage(head.y)
      ctx.save(); ctx.translate(head.x, head.y); ctx.rotate(angle)
      ctx.globalAlpha = 1
      const glow = 56, stretch = 1 + speed / 12
      ctx.drawImage(page ? sprites[side].pageGlow : sprites[side].glow, -glow * stretch / 2, -glow / 2, glow * stretch, glow)
      ctx.drawImage(sprites[side].streak, -glow * stretch * 0.9, -4, glow * stretch * 1.8, 8)
      if(page) { //white light would only rub out the text under it, on paper the core is the star's ink
        ctx.fillStyle = deep[side]
        ctx.beginPath(); ctx.ellipse(0, 0, 4 * stretch, 3, 0, 0, Math.PI * 2); ctx.fill()
      } else {
        ctx.globalCompositeOperation = 'lighter'
        ctx.drawImage(core, -9, -9, 18, 18)
        ctx.globalCompositeOperation = 'source-over'
      }
      ctx.restore()
    }

    // a punch through the clouds: a flat bright flare along the cloud top
    function drawFlashes() {
      flashes = flashes.filter(f => now - f.at < 700)
      for(const f of flashes) {
        const t = (now - f.at) / 700, y = f.y - scrollY
        ctx.globalAlpha = (1 - t) ** 2
        const length = 520 * (0.3 + 0.7 * easeOut(t))
        ctx.drawImage(sprites[f.side].streak, f.x - length / 2, y - 6, length, 12)
        ctx.globalCompositeOperation = 'lighter'
        ctx.drawImage(core, f.x - 24, y - 5, 48, 10)
        ctx.globalCompositeOperation = 'source-over'
      }
      ctx.globalAlpha = 1
    }

    // the hit on the page, behind the text: a soft bloom of the star's light and a short flat flare
    // through the name, like a lens catches a bright point. fades out quickly
    function drawBursts() {
      bursts = bursts.filter(b => now - b.at < burstLife)
      for(const b of bursts) {
        const t = (now - b.at) / burstLife, x = b.x, y = b.y - scrollY, reach = Math.min(1, width / 900)
        const bloom = (80 + 300 * reach) * (0.5 + 0.5 * easeOut(Math.min(1, t * 3)))
        back.globalAlpha = (1 - t) ** 2
        back.drawImage(sprites[b.side].glow, x - bloom / 2, y - bloom / 2, bloom, bloom)
        back.globalAlpha = (1 - t) ** 3 * 0.5
        back.drawImage(sprites[b.side].pageGlow, x - bloom / 5, y - bloom / 5, bloom / 2.5, bloom / 2.5)
        back.globalAlpha = (1 - t) ** 4
        const flare = (120 + 320 * reach) * (0.4 + 0.6 * easeOut(Math.min(1, t * 2)))
        back.drawImage(sprites[b.side].pageStreak, x - flare / 2, y - 5, flare, 10)
      }
      back.globalAlpha = 1
    }

    // sparks fly out and fall, each one a short streak along its way (motion blur) that is gone in a blink
    function drawSparks() {
      sparks = sparks.filter(s => now - s.at < s.life)
      back.lineCap = 'round'
      for(const s of sparks) {
        const step = Math.min(40, now - s.last); s.last = now
        s.vy += 0.0012 * step; s.x += s.vx * step; s.y += s.vy * step
        const fade = (1 - (now - s.at) / s.life) ** 1.5, y = s.y - scrollY
        const tail = back.createLinearGradient(s.x - s.vx * 45, y - s.vy * 45, s.x, y)
        tail.addColorStop(0, rgba(bright[s.side], 0)); tail.addColorStop(1, rgba(deep[s.side], fade))
        back.globalAlpha = 1; back.strokeStyle = tail; back.lineWidth = 1.6
        back.beginPath(); back.moveTo(s.x - s.vx * 45, y - s.vy * 45); back.lineTo(s.x, y); back.stroke()
      }
    }

    // torn cloud, blown out of the hole and thinning away
    function drawPuffs() {
      puffs = puffs.filter(p => now - p.at < 1400)
      for(const p of puffs) {
        const t = (now - p.at) / 1400, x = p.x + p.vx * (now - p.at), y = p.y + p.vy * (now - p.at) - scrollY
        const size = p.size * (1 + t * 1.5)
        ctx.globalAlpha = (1 - t) ** 2
        ctx.drawImage(puff, x - size / 2, y - size / 2, size, size)
      }
      ctx.globalAlpha = 1
    }

    // the name glows in the star's colour for a moment, nothing around it moves
    function flashWords() {
      wordHits = wordHits.filter(h => {
        const t = clamp01((now - h.at) / wordFlash), glow = (1 - t) ** 2
        h.word.style.textShadow = t < 1 ? `0 0 ${16 * glow}px ${rgba(bright[h.side], glow)}, 0 0 ${4 * glow}px ${rgba(deep[h.side], glow * 0.6)}` : ''
        return t < 1
      })
    }

    //endregion

    // a device that cannot keep 20 frames per second gets the still page instead
    function checkSpeed(time) {
      frameTimes.push(time)
      if(frameTimes.length < 45) return
      const gaps = frameTimes.slice(5).map((t, i) => t - frameTimes[i + 4]).sort((a, b) => a - b)
      if(gaps[gaps.length >> 1] > 50) onSlow()
      checkSpeed.done = true
    }

    function loop(time) {
      frame(time)
      if(!checkSpeed.done) checkSpeed(time)
      frameId = requestAnimationFrame(loop)
    }

    const redraw = () => frame(performance.now())
    const watch = new ResizeObserver(resize) //also when another language makes the text longer
    watch.observe(header)
    addEventListener('resize', resize)
    if(still) addEventListener('scroll', redraw, { passive: true }) //nothing moves on its own, the drawing just follows the page
    rows.forEach(row => row.words.forEach(word => word.classList.toggle('lit', still)))
    resize()
    if(!still) frameId = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(frameId)
      watch.disconnect()
      removeEventListener('resize', resize)
      removeEventListener('scroll', redraw)
      header.style.top = ''
    }
  }, [technologies, projects, still, onSlow, skyRef])

  return (
    <>
      <canvas ref={backRef} className="burst" aria-hidden="true" />
      <canvas ref={ref} className="constellation" aria-hidden="true" />
    </>
  )
}
