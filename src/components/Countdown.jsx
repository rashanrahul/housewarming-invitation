import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Timer } from 'lucide-react'

const eventDate = new Date('2026-12-20T10:00:00+05:30').getTime()

function calcTime() {
  const diff = eventDate - Date.now()
  if (diff <= 0) return null
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60)
  }
}

function FlipTile({ value, label, accent }) {
  const prev = useRef(value)
  const [flipping, setFlipping] = useState(false)

  useEffect(() => {
    if (prev.current !== value) {
      setFlipping(true)
      const t = setTimeout(() => setFlipping(false), 380)
      prev.current = value
      return () => clearTimeout(t)
    }
  }, [value])

  const display = String(value ?? 0).padStart(2, '0')

  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <div className="relative w-full" style={{ perspective: '600px' }}>
        <motion.div
          animate={flipping ? { rotateX: [0, -85, 0] } : { rotateX: 0 }}
          transition={{ duration: 0.38, ease: 'easeInOut' }}
          style={{ transformStyle: 'preserve-3d' }}
          className="relative w-full text-center py-6 sm:py-8 md:py-10"
        >
          {/* card bg */}
          <div className="absolute inset-0 rounded-md" style={{
            background: `linear-gradient(145deg,${accent}20 0%,${accent}08 100%)`,
            border: `1px solid ${accent}44`,
            boxShadow: `0 16px 48px #00000077, inset 0 1px 0 ${accent}22`
          }} />
          {/* split line */}
          <div className="absolute left-4 right-4 top-1/2 h-px" style={{ background: `${accent}30` }} />

          <AnimatePresence mode="wait">
            <motion.span
              key={display}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.22 }}
              className="relative font-serif tabular-nums block"
              style={{
                fontSize: 'clamp(2rem,6vw,3.5rem)',
                color: accent,
                textShadow: `0 0 28px ${accent}88`,
                letterSpacing: '0.04em'
              }}
            >
              {display}
            </motion.span>
          </AnimatePresence>
        </motion.div>
        {/* bottom glow */}
        <div className="absolute -bottom-1 left-3 right-3 h-3 blur-md rounded-b-md" style={{ background: `${accent}20` }} />
      </div>
      <p className="uppercase tracking-[0.25em] text-[9px] sm:text-[10px]" style={{ color: `${accent}88` }}>
        {label}
      </p>
    </div>
  )
}

export default function Countdown() {
  const [time, setTime] = useState(calcTime)

  useEffect(() => {
    const t = setInterval(() => setTime(calcTime()), 1000)
    return () => clearInterval(t)
  }, [])

  const items = [
    { label: 'Days',    value: time?.days,    accent: '#a78bfa' },
    { label: 'Hours',   value: time?.hours,   accent: '#60a5fa' },
    { label: 'Minutes', value: time?.minutes, accent: '#34d399' },
    { label: 'Seconds', value: time?.seconds, accent: '#f472b6' },
  ]

  return (
    <section
      className="centered-page-section relative w-full overflow-hidden"
      style={{ background: 'linear-gradient(145deg,#0d0520 0%,#160a35 40%,#0d0520 100%)' }}
    >
      {/* nebula */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 30% 50%,#7c3aed20 0%,transparent 60%)' }} />
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 70% 50%,#2563eb18 0%,transparent 60%)' }} />

      {/* stars */}
      {Array.from({ length: 22 }).map((_, i) => (
        <motion.div key={i} className="absolute rounded-full bg-white pointer-events-none"
          style={{ width: 1 + (i % 2), height: 1 + (i % 2), left: `${(i * 4.6) % 100}%`, top: `${(i * 6.8) % 100}%`, opacity: 0.2 }}
          animate={{ opacity: [0.1, 0.6, 0.1] }}
          transition={{ duration: 2 + (i % 3), repeat: Infinity, delay: i * 0.2 }}
        />
      ))}

      {/* content */}
      <div className="relative z-10 w-full max-w-3xl mx-auto px-6 sm:px-8 text-center flex flex-col items-center">
        <motion.div animate={{ rotateZ: [0, 20, -20, 0], scale: [1, 1.3, 1] }}
          transition={{ duration: 4, repeat: Infinity }} className="mb-6">
          <Timer size={30} style={{ color: '#a78bfa', filter: 'drop-shadow(0 0 14px #a78bfa)' }} />
        </motion.div>

        <p className="uppercase tracking-[0.35em] text-[10px] sm:text-xs mb-4" style={{ color: '#a78bfa' }}>
          Counting Every Moment
        </p>
        <h2 className="font-serif leading-tight mb-3"
          style={{ fontSize: 'clamp(1.8rem,5vw,3.8rem)', color: '#ede9fe', textShadow: '0 0 60px rgba(167,139,250,0.25)' }}>
          Until We Welcome You
        </h2>
        <p className="text-xs sm:text-sm mb-12" style={{ color: '#8b7ab8' }}>
          Our Special Day Is Almost Here
        </p>

        {time ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5 w-full">
            {items.map((item, i) => (
              <motion.div key={item.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, type: 'spring' }}
              >
                <FlipTile value={item.value} label={item.label} accent={item.accent} />
              </motion.div>
            ))}
          </div>
        ) : (
          <h3 className="font-serif text-2xl sm:text-3xl" style={{ color: '#a78bfa' }}>
            The Celebration Has Begun!
          </h3>
        )}
      </div>
    </section>
  )
}
