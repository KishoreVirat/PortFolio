import { useEffect, useRef } from 'react'

const PARTICLE_COUNT = 520
const CENTER_GLOW = 'rgba(0, 180, 200, 0.08)'

function createParticle(maxDist) {
  return {
    angle: Math.random() * Math.PI * 2,
    distance: Math.random() * maxDist * 0.15,
    speed: 2.5 + Math.random() * 5.5,
    opacity: 0.3 + Math.random() * 0.7,
  }
}

export default function AnimatedBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animationId
    let particles = []
    let width = 0
    let height = 0
    let maxDist = 0

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width
      canvas.height = height
      maxDist = Math.hypot(width, height) * 0.65
      particles = Array.from({ length: PARTICLE_COUNT }, () =>
        createParticle(maxDist),
      )
    }

    const drawBackground = () => {
      const cx = width / 2
      const cy = height / 2

      const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxDist)
      bg.addColorStop(0, '#000508')
      bg.addColorStop(0.25, '#021018')
      bg.addColorStop(0.55, '#032028')
      bg.addColorStop(1, '#043040')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, width, height)

      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxDist * 0.35)
      glow.addColorStop(0, CENTER_GLOW)
      glow.addColorStop(1, 'transparent')
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, width, height)
    }

    const animate = () => {
      drawBackground()

      const cx = width / 2
      const cy = height / 2

      particles.forEach((p) => {
        const prevDist = p.distance
        p.distance += p.speed

        if (p.distance > maxDist) {
          p.distance = Math.random() * 12
          p.angle = Math.random() * Math.PI * 2
          p.speed = 2.5 + Math.random() * 5.5
        }

        const x = cx + Math.cos(p.angle) * p.distance
        const y = cy + Math.sin(p.angle) * p.distance
        const px = cx + Math.cos(p.angle) * prevDist
        const py = cy + Math.sin(p.angle) * prevDist

        const progress = p.distance / maxDist
        const alpha = p.opacity * Math.min(1, progress * 1.8)
        const lineW = 0.6 + progress * 2.8

        ctx.beginPath()
        ctx.moveTo(px, py)
        ctx.lineTo(x, y)
        ctx.strokeStyle = `rgba(0, 238, 255, ${alpha})`
        ctx.lineWidth = lineW
        ctx.lineCap = 'round'
        ctx.stroke()

        if (progress > 0.15) {
          ctx.beginPath()
          ctx.arc(x, y, 0.8 + progress * 1.2, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(120, 255, 255, ${alpha * 0.6})`
          ctx.fill()
        }
      })

      animationId = requestAnimationFrame(animate)
    }

    resize()
    animate()

    window.addEventListener('resize', resize)
    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <div className="animated-bg" aria-hidden="true">
      <canvas ref={canvasRef} className="animated-bg__canvas" />
      <div className="animated-bg__vignette" />
    </div>
  )
}
