import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { Sparkles, Home } from 'lucide-react'

export default function DoorReveal({ onComplete }) {
  const [opening, setOpening] = useState(false)

  const handleOpen = () => {
    if (opening) return
    setOpening(true)
    setTimeout(onComplete, 2000)
  }

  return (
    <section
      className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center"
      style={{ background: 'radial-gradient(ellipse at center,#1a1208 0%,#080e09 100%)' }}
    >
      {/* ambient glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={opening
          ? { background: ['radial-gradient(ellipse at center,#66502b 0%,#080e09 65%)', 'radial-gradient(ellipse at center,#c9a96e55 0%,#080e09 70%)'] }
          : { background: 'radial-gradient(ellipse at center,#3d2e18 0%,#080e09 65%)' }}
        transition={{ duration: 1.5 }}
      />

      {/* burst rays */}
      {opening && (
        <motion.div
          className="absolute inset-0 pointer-events-none flex items-center justify-center"
          initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0] }} transition={{ duration: 2 }}
        >
          {Array.from({ length: 16 }).map((_, i) => (
            <div key={i} className="absolute origin-left"
              style={{ width: '55vw', height: '1px', background: 'linear-gradient(to right,#c9a96eaa,transparent)', transform: `rotate(${i * 22.5}deg)`, left: '50%', top: '50%' }} />
          ))}
        </motion.div>
      )}

      {/* text — sits behind door, fades out on open */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center z-10 px-6 text-center"
        animate={opening ? { opacity: 0, scale: 0.94 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <motion.div
          animate={{ rotateZ: [0, 18, -18, 0], scale: [1, 1.25, 1] }}
          transition={{ duration: 3.5, repeat: Infinity }}
        >
          <Sparkles size={28} style={{ color: '#c9a96e', filter: 'drop-shadow(0 0 14px #c9a96e)' }} />
        </motion.div>
        <p className="uppercase tracking-[0.35em] text-[10px] sm:text-xs mt-5 mb-3" style={{ color: '#c9a96e' }}>
          A New Chapter Begins
        </p>
        <h1
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight mb-3"
          style={{ color: '#f4ebdd', textShadow: '0 0 50px rgba(201,169,110,0.35)' }}
        >
          Welcome Home
        </h1>
        <p className="tracking-widest text-[10px] sm:text-xs uppercase" style={{ color: '#d6c4a5' }}>
          Join us for our Housewarming Celebration
        </p>
      </motion.div>

      {/* 3D door — fixed responsive size */}
      <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
        <div
          className="relative flex"
          style={{
            perspective: '1600px',
            width: 'min(80vw, 320px)',
            height: 'min(62vh, 480px)',
          }}
        >
          {/* frame glow */}
          <motion.div
            className="absolute -inset-3 pointer-events-none"
            animate={opening
              ? { boxShadow: ['0 0 0px #c9a96e00', '0 0 80px #c9a96eaa', '0 0 160px #c9a96ecc', '0 0 0px #c9a96e00'] }
              : { boxShadow: '0 0 30px #c9a96e22' }}
            transition={{ duration: 2 }}
          />

          {/* Left door */}
          <motion.div
            animate={{ rotateY: opening ? -118 : 0 }}
            transition={{ duration: 2, ease: [0.7, 0, 0.2, 1] }}
            className="relative w-1/2 h-full origin-left"
            style={{
              transformStyle: 'preserve-3d',
              border: '2px solid #c9a96e',
              background: 'linear-gradient(135deg,#4a3420,#241b13,#100d09)',
              boxShadow: '4px 0 20px rgba(0,0,0,0.6)'
            }}
          >
            <div className="absolute inset-2 border" style={{ borderColor: '#c9a96e55' }} />
            <div className="absolute inset-5 border" style={{ borderColor: '#c9a96e25' }} />
            {[22, 42, 62, 80].map((t, i) => (
              <div key={i} className="absolute left-3 right-3 h-px" style={{ top: `${t}%`, background: '#c9a96e12' }} />
            ))}
            <motion.div
              className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full"
              style={{ background: '#e5c47d' }}
              animate={!opening ? { boxShadow: ['0 0 8px #e5c47d', '0 0 24px #e5c47d', '0 0 8px #e5c47d'] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to right,rgba(0,0,0,0.5),transparent)' }} />
          </motion.div>

          {/* Right door */}
          <motion.div
            animate={{ rotateY: opening ? 118 : 0 }}
            transition={{ duration: 2, ease: [0.7, 0, 0.2, 1] }}
            className="relative w-1/2 h-full origin-right"
            style={{
              transformStyle: 'preserve-3d',
              border: '2px solid #c9a96e',
              background: 'linear-gradient(225deg,#4a3420,#241b13,#100d09)',
              boxShadow: '-4px 0 20px rgba(0,0,0,0.6)'
            }}
          >
            <div className="absolute inset-2 border" style={{ borderColor: '#c9a96e55' }} />
            <div className="absolute inset-5 border" style={{ borderColor: '#c9a96e25' }} />
            {[22, 42, 62, 80].map((t, i) => (
              <div key={i} className="absolute left-3 right-3 h-px" style={{ top: `${t}%`, background: '#c9a96e12' }} />
            ))}
            <motion.div
              className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full"
              style={{ background: '#e5c47d' }}
              animate={!opening ? { boxShadow: ['0 0 8px #e5c47d', '0 0 24px #e5c47d', '0 0 8px #e5c47d'] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to left,rgba(0,0,0,0.5),transparent)' }} />
          </motion.div>
        </div>
      </div>

      {/* Enter button */}
      <AnimatePresence>
        {!opening && (
          <motion.div
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}
            transition={{ delay: 0.6 }}
            className="absolute bottom-10 z-30 flex justify-center w-full px-6"
          >
            <motion.button
              onClick={handleOpen}
              whileHover={{ scale: 1.06, y: -4, boxShadow: '0 20px 50px rgba(201,169,110,0.55), 0 0 0 1px #c9a96e' }}
              whileTap={{ scale: 0.96, y: 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="pointer-events-auto relative inline-flex items-center justify-center gap-2 overflow-hidden font-medium uppercase tracking-widest text-[11px] sm:text-xs w-full max-w-xs py-4"
              style={{
                background: 'linear-gradient(135deg,#c9a96eee,#a8874e99,#c9a96ecc)',
                color: '#0a0e09',
                boxShadow: '0 8px 32px rgba(201,169,110,0.45), inset 0 1px 0 rgba(255,255,255,0.3)',
                borderRadius: '4px'
              }}
            >
              <motion.span
                className="absolute inset-0 -skew-x-12"
                style={{ background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.25),transparent)' }}
                animate={{ x: ['-120%', '220%'] }}
                transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1 }}
              />
              <Home size={15} />
              Enter Our Home
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {opening && (
        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="absolute bottom-10 z-30 text-center w-full text-[10px] sm:text-xs tracking-[0.3em] uppercase px-6"
          style={{ color: '#c9a96e' }}
        >
          Welcome to our new beginning...
        </motion.p>
      )}
    </section>
  )
}
