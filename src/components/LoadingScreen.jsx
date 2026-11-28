
import { useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Home } from 'lucide-react'

const dots = [0, 1, 2, 3, 4]

function LoadingScreen({ onComplete }) {
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const timer = setTimeout(onComplete, shouldReduceMotion ? 500 : 3200)
    return () => clearTimeout(timer)
  }, [onComplete, shouldReduceMotion])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: shouldReduceMotion ? 0.2 : 1 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-5 text-center overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at center, #1e2d26 0%, #0d1410 100%)' }}
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#c9a96e18_0%,transparent_65%)]" />

      {/* Floating sparkle dots */}
      {!shouldReduceMotion && dots.map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-[#e5c47d]"
          style={{
            width: 3 + i * 0.8,
            height: 3 + i * 0.8,
            left: `${15 + i * 16}%`,
            bottom: '-8px',
            boxShadow: '0 0 8px #e5c47d'
          }}
          animate={{ y: ['0vh', '-110vh'], opacity: [0, 0.8, 0] }}
          transition={{ duration: 5 + i * 1.2, delay: i * 0.5, repeat: Infinity, ease: 'linear' }}
        />
      ))}

      {/* House icon */}
      <motion.div
        animate={shouldReduceMotion ? {} : { y: [0, -12, 0], filter: ['drop-shadow(0 0 8px #c9a96e88)', 'drop-shadow(0 0 24px #c9a96e)', 'drop-shadow(0 0 8px #c9a96e88)'] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative mb-8"
      >
        <Home size={52} className="text-[#c9a96e]" />
        {!shouldReduceMotion && (
          <motion.div
            className="absolute inset-0 rounded-full bg-[#c9a96e]/15 blur-2xl"
            animate={{ scale: [1, 1.6, 1], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          />
        )}
      </motion.div>

      {/* Shimmer line */}
      <div className="relative h-px w-44 mb-8 overflow-hidden bg-[#c9a96e]/20">
        {!shouldReduceMotion && (
          <motion.div
            className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#c9a96e] to-transparent"
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 2.5, ease: 'easeOut' }}
          className="absolute inset-0 bg-[#c9a96e] origin-left"
        />
      </div>

      {/* Text */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.9 }}
        className="text-3xl sm:text-4xl md:text-5xl text-[#f4ebdd] leading-tight mb-4"
      >
        Preparing Your Invitation
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="text-[#c9a96e] text-[9px] sm:text-[10px] tracking-[0.4em] uppercase"
      >
        A Beautiful Beginning
      </motion.p>

      {/* Loading dots */}
      {!shouldReduceMotion && (
        <div className="flex gap-2 mt-8">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-[#c9a96e]"
              animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
              transition={{ duration: 1.2, delay: i * 0.2, repeat: Infinity }}
            />
          ))}
        </div>
      )}
    </motion.div>
  )
}

export default LoadingScreen
