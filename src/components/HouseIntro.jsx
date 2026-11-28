import { motion } from 'framer-motion'
import { Sparkles, ChevronDown } from 'lucide-react'

export default function HouseIntro({ onEnter }) {
  return (
    <section
      className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center px-6 py-24"
      style={{ background: 'linear-gradient(145deg,#050e09 0%,#0a1e12 40%,#050e09 100%)' }}
    >
      {/* BG image */}
      <motion.div
        initial={{ scale: 1.12 }} animate={{ scale: 1.04 }}
        transition={{ duration: 9, ease: 'easeOut' }}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `linear-gradient(rgba(5,14,9,0.6),rgba(5,14,9,0.92)),url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=90')` }}
      />

      {/* ambient orbs */}
      {[
        { top: '10%', left: '5%', size: 200, color: '#c9a96e', delay: 0 },
        { top: '60%', left: '80%', size: 240, color: '#4ecdb4', delay: 1 },
        { top: '75%', left: '15%', size: 160, color: '#c9a96e', delay: 2 },
      ].map((o, i) => (
        <motion.div key={i} className="absolute rounded-full pointer-events-none"
          style={{ top: o.top, left: o.left, width: o.size, height: o.size, background: `radial-gradient(circle,${o.color}18 0%,transparent 70%)`, filter: 'blur(40px)' }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 5 + i * 1.5, delay: o.delay, repeat: Infinity }}
        />
      ))}

      {/* bottom fade */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top,#050e09 0%,transparent 35%)' }} />

      {/* ── CONTENT ── */}
      <div className="relative z-10 w-full max-w-2xl mx-auto text-center flex flex-col items-center">

        <motion.div
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="flex flex-col items-center"
        >
          <motion.div
            animate={{ rotateZ: [0, 18, -18, 0], scale: [1, 1.3, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <Sparkles size={28} style={{ color: '#c9a96e', filter: 'drop-shadow(0 0 14px #c9a96e)' }} />
          </motion.div>
          <p className="uppercase tracking-[0.35em] text-[10px] sm:text-xs mt-5 mb-6" style={{ color: '#d6bd8c' }}>
            You Are Cordially Invited
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif leading-tight mb-5"
          style={{
            fontSize: 'clamp(2.6rem, 8vw, 6rem)',
            color: '#f4ebdd',
            textShadow: '0 0 80px rgba(201,169,110,0.3)'
          }}
        >
          New Beginnings
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 1.2 }}
          className="uppercase tracking-[0.25em] text-[10px] sm:text-xs mb-8"
          style={{ color: '#e4d5b8' }}
        >
          A Beautiful New Chapter Begins
        </motion.p>

        {/* divider */}
        <motion.div className="flex items-center justify-center gap-3 mb-10 w-full">
          <motion.div initial={{ width: 0 }} animate={{ width: 60 }} transition={{ delay: 1.2, duration: 1 }}
            className="h-px flex-shrink-0" style={{ background: 'linear-gradient(to right,transparent,#c9a96e)' }} />
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.6 }}
            className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: '#c9a96e', boxShadow: '0 0 12px #c9a96e' }} />
          <motion.div initial={{ width: 0 }} animate={{ width: 60 }} transition={{ delay: 1.2, duration: 1 }}
            className="h-px flex-shrink-0" style={{ background: 'linear-gradient(to left,transparent,#c9a96e)' }} />
        </motion.div>

        {/* button — full width on mobile, auto on larger */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          whileHover={{ scale: 1.05, y: -4, boxShadow: '0 20px 50px rgba(201,169,110,0.55), 0 0 0 1px #c9a96e' }}
          whileTap={{ scale: 0.97, y: 0 }}
          onClick={onEnter}
          className="relative inline-flex items-center justify-center gap-2 overflow-hidden font-medium uppercase tracking-widest text-[11px] sm:text-xs w-full sm:w-auto sm:px-12 py-4"
          style={{
            background: 'linear-gradient(135deg,#c9a96eee,#a8874e99,#c9a96ecc)',
            color: '#0a1e12',
            boxShadow: '0 8px 32px rgba(201,169,110,0.45), inset 0 1px 0 rgba(255,255,255,0.3)',
            borderRadius: '4px',
            minHeight: '52px'
          }}
        >
          <motion.span
            className="absolute inset-0 -skew-x-12"
            style={{ background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.25),transparent)' }}
            animate={{ x: ['-120%', '220%'] }}
            transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.2 }}
          />
          Open Invitation
          <ChevronDown size={15} />
        </motion.button>
      </div>

      <motion.p
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-6 left-0 right-0 text-center text-[9px] sm:text-[10px] uppercase tracking-[0.35em]"
        style={{ color: '#c9a96e66' }}
      >
        A New Home • A New Beginning
      </motion.p>
    </section>
  )
}
