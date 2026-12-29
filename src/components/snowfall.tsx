import { useEffect, useRef } from 'react'

type Flake = { x: number; y: number; radius: number }

const NUMBER_OF_FLAKES = 60

const Snowfall = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const W = window.innerWidth
    const H = window.innerHeight
    canvas.width = W
    canvas.height = H

    const flakes: Flake[] = Array.from({ length: NUMBER_OF_FLAKES }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      radius: Math.random() * 3 + 1,
    }))

    let angle = 0

    const moveFlakes = () => {
      angle += 0.01
      flakes.forEach((f, i) => {
        // cos and sin for moving diagonally
        f.y += Math.cos(angle) + 1 + f.radius / 2
        f.x += Math.sin(angle) * 2

        // Start flakes over at the top, or from the side for a more natural look
        if (f.x > W + 5 || f.x < -5 || f.y > H) {
          if (i % 3 > 0) {
            flakes[i] = { x: Math.random() * W, y: -10, radius: f.radius }
          } else if (Math.sin(angle) > 0) {
            flakes[i] = { x: -5, y: Math.random() * H, radius: f.radius }
          } else {
            flakes[i] = { x: W + 5, y: Math.random() * H, radius: f.radius }
          }
        }
      })
    }

    const drawFlakes = () => {
      ctx.clearRect(0, 0, W, H)
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)'
      ctx.beginPath()
      flakes.forEach((f) => {
        ctx.moveTo(f.x, f.y)
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2, true)
      })
      ctx.fill()
      moveFlakes()
    }

    const timer = setInterval(drawFlakes, 30)
    return () => clearInterval(timer)
  }, [])

  return <canvas ref={canvasRef} className="snowfall" aria-hidden="true" />
}

export default Snowfall
