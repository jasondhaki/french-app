import { useEffect, useState } from 'react'

const COLORS = ['#6366f1', '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#f97316']
const COUNT = 72

type Particle = {
  id: number
  color: string
  left: number
  delay: number
  duration: number
  w: number
  h: number
  isCircle: boolean
}

function makeParticles(): Particle[] {
  return Array.from({ length: COUNT }, (_, i) => ({
    id: i,
    color: COLORS[i % COLORS.length],
    left: 2 + (i / COUNT) * 96 + (Math.sin(i * 2.3) * 4),
    delay: (i / COUNT) * 1.4,
    duration: 2 + (i % 5) * 0.3,
    w: 5 + (i % 8),
    h: 4 + (i % 12),
    isCircle: i % 3 === 0,
  }))
}

export function Confetti({ active }: { active: boolean }) {
  const [particles] = useState(makeParticles)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!active) return
    setVisible(true)
    const t = setTimeout(() => setVisible(false), 4500)
    return () => clearTimeout(t)
  }, [active])

  if (!visible) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            left: `${p.left}%`,
            top: -14,
            width: p.w,
            height: p.h,
            backgroundColor: p.color,
            borderRadius: p.isCircle ? '50%' : '2px',
            animation: `confettiFall ${p.duration}s ${p.delay}s ease-in forwards`,
          }}
        />
      ))}
    </div>
  )
}
