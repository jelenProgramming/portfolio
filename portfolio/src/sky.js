// canvas 2d dawn sky with volumetric strata cloud layers that blend into --paper at the horizon

const layerSpecs = [
  { src: '/clouds/rose-1.webp', speed: 4.5, y: 0.64, scale: 0.56, alpha: 0.72, offset: 0.0 },
  { src: '/clouds/rose-2.webp', speed: 8.0, y: 0.73, scale: 0.52, alpha: 0.82, offset: 0.37 },
  { src: '/clouds/rose-3.webp', speed: 12.5, y: 0.82, scale: 0.48, alpha: 0.9, offset: 0.68 },
]

// deterministic faint background stars in the upper night sky
const bgStars = Array.from({ length: 42 }, (_, i) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453
  const t = Math.sin(i * 269.5 + 183.3) * 43758.5453
  return {
    x: s - Math.floor(s),
    y: (t - Math.floor(t)) * 0.44,
    r: 0.6 + (i % 3) * 0.35,
    phase: i * 1.7,
  }
})

export function createSky(canvas, onReady) {
  const ctx = canvas.getContext('2d')
  if(!ctx) return null

  const layers = layerSpecs.map(spec => {
    const img = new Image()
    img.decoding = 'async'
    img.src = spec.src
    img.onload = () => onReady?.()
    return { ...spec, img }
  })

  let width = 0, height = 0

  return {
    resize(w, h) {
      const ratio = Math.min(devicePixelRatio || 1, 2)
      width = w; height = h
      canvas.width = Math.max(1, Math.round(w * ratio))
      canvas.height = Math.max(1, Math.round(h * ratio))
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    },

    draw(timeMs, still) {
      if(!width || !height) return
      const sec = still ? 0 : timeMs / 1000

      // atmospheric dawn gradient: night indigo -> violet -> rose -> peach -> paper
      const grad = ctx.createLinearGradient(0, 0, 0, height)
      grad.addColorStop(0.0, '#1e1c4d')
      grad.addColorStop(0.28, '#5e4c8d')
      grad.addColorStop(0.54, '#d88799')
      grad.addColorStop(0.78, '#f8c9a8')
      grad.addColorStop(1.0, '#fdfdfc')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, width, height)

      // low sun glow on the left horizon
      const sunX = width * 0.14, sunY = height * 0.86, sunR = Math.max(width, height) * 0.55
      const sun = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, sunR)
      sun.addColorStop(0, 'rgba(255, 222, 184, 0.42)')
      sun.addColorStop(0.45, 'rgba(248, 185, 160, 0.16)')
      sun.addColorStop(1, 'rgba(248, 185, 160, 0)')
      ctx.fillStyle = sun
      ctx.fillRect(0, 0, width, height)

      // faint twinkling stars where the sky is still dark
      for(const s of bgStars) {
        const fade = Math.max(0, 1 - s.y / 0.44)
        const twinkle = still ? 0.65 : 0.4 + 0.4 * Math.sin(sec * 1.4 + s.phase)
        ctx.fillStyle = `rgba(253, 253, 252, ${(fade * twinkle * 0.65).toFixed(3)})`
        ctx.beginPath()
        ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // seamless drifting strata cloud layers
      for(const layer of layers) {
        const img = layer.img
        if(!img.complete || !img.naturalWidth) continue
        const drawH = Math.max(180, height * layer.scale)
        const drawW = drawH * (img.naturalWidth / img.naturalHeight)
        const drift = (sec * layer.speed + layer.offset * drawW) % drawW
        const top = height * layer.y - drawH * 0.45
        ctx.globalAlpha = layer.alpha
        for(let x = -drift; x < width; x += drawW) {
          ctx.drawImage(img, x, top, drawW + 1, drawH)
        }
      }
      ctx.globalAlpha = 1

      // smooth blend into --paper at the bottom horizon with zero seam
      const fogTop = height * 0.72
      const fog = ctx.createLinearGradient(0, fogTop, 0, height)
      fog.addColorStop(0, 'rgba(253, 253, 252, 0)')
      fog.addColorStop(0.58, 'rgba(253, 253, 252, 0.62)')
      fog.addColorStop(1, '#fdfdfc')
      ctx.fillStyle = fog
      ctx.fillRect(0, fogTop, width, height - fogTop)
    },
  }
}
