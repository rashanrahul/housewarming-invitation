
import { useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

function GoldenParticles() {
  const shouldReduceMotion = useReducedMotion()

  const particles = useMemo(() => {
    return Array.from({ length: 28 }, (_, i) => ({
      id: i,
      left: `${(i * 3.7 + (i * 7) % 5) % 100}%`,
      delay: (i * 0.4) % 10,
      duration: 9 + (i % 7) * 1.5,
      size: 2 + (i % 4),
      isStar: i % 3 === 0,
      color: i % 5 === 0 ? '#f0d080' : i % 7 === 0 ? '#e8c4a0' : '#e5c47d',
      drift: (i % 2 === 0 ? 1 : -1) * (10 + (i % 20))
    }))
  }, [])

  if (shouldReduceMotion) return null

  return (
    <div className="fixed inset-0 z-40 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute will-change-transform"
          style={{
            left: p.left,
            bottom: '-12px',
            width: p.size,
            height: p.size,
            borderRadius: p.isStar ? '2px' : '50%',
            background: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
            rotate: p.isStar ? '45deg' : '0deg'
          }}
          animate={{
            y: ['0vh', '-115vh'],
            x: [0, p.drift, 0, -p.drift * 0.5, 0],
            opacity: [0, 0.85, 0.85, 0],
            scale: [0.4, 1, 0.8, 0.2],
            rotate: p.isStar ? [45, 135, 225] : [0, 0]
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear'
          }}
        />
      ))}
    </div>
  )
}

export default GoldenParticles
