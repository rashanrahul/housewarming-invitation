import { motion } from 'framer-motion'
import { MessageCircleHeart, Heart, Send } from 'lucide-react'

const whatsappUrl = `https://wa.me/94707937390?text=${encodeURIComponent(
  'Congratulations on your beautiful new home! Wishing you happiness, peace and countless beautiful memories.'
)}`

function Bubble({ text, style, delay }) {
  return (
    <motion.div
      className="absolute hidden lg:block pointer-events-none select-none"
      style={{ ...style, maxWidth: 170 }}
      animate={{ y: [0, -16, 0], rotate: [0, 3, -3, 0] }}
      transition={{ duration: 5, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div className="px-4 py-3 rounded-2xl text-[10px] leading-relaxed"
        style={{
          background: 'rgba(78,205,180,0.1)',
          border: '1px solid rgba(78,205,180,0.22)',
          color: '#4ecdb4',
          backdropFilter: 'blur(8px)',
          boxShadow: '0 8px 28px rgba(78,205,180,0.08)'
        }}>
        {text}
      </div>
    </motion.div>
  )
}

export default function GuestWishes() {
  return (
    <section
      id="wishes"
      className="centered-page-section relative w-full overflow-hidden"
      style={{ background: 'linear-gradient(145deg,#030f0d 0%,#071a16 40%,#030f0d 100%)' }}
    >
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center,#0d4a3a 0%,transparent 65%)' }} />

      <Bubble text="Wishing you joy & happiness! 🏡" style={{ top: '14%', left: '3%' }} delay={0} />
      <Bubble text="Congratulations on your new home! ✨" style={{ top: '18%', right: '3%' }} delay={1.5} />
      <Bubble text="May your home be filled with love 💚" style={{ bottom: '20%', left: '3%' }} delay={0.8} />
      <Bubble text="So happy for you both! 🎉" style={{ bottom: '22%', right: '3%' }} delay={2} />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="relative z-10 w-full max-w-xl mx-auto px-6 sm:px-8 text-center flex flex-col items-center"
      >
        <motion.div
          animate={{ rotateY: [0, 20, -20, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
          style={{ transformStyle: 'preserve-3d', perspective: '600px' }}
          className="mb-6"
        >
          <MessageCircleHeart size={34} style={{ color: '#4ecdb4', filter: 'drop-shadow(0 0 18px #4ecdb4)' }} />
        </motion.div>

        <p className="uppercase tracking-[0.35em] text-[10px] sm:text-xs mb-4" style={{ color: '#4ecdb4' }}>
          Share Your Blessings
        </p>
        <h2 className="font-serif leading-tight mb-5"
          style={{ fontSize: 'clamp(1.8rem,5vw,3.8rem)', color: '#e0f5f0', textShadow: '0 0 60px rgba(78,205,180,0.18)' }}>
          Send Your Wishes
        </h2>

        {/* dot divider */}
        <div className="flex items-center justify-center gap-2 mb-7">
          {[0, 1, 2, 3, 4].map(i => (
            <motion.div key={i} className="rounded-full"
              style={{ width: i === 2 ? 8 : 4, height: i === 2 ? 8 : 4, background: '#4ecdb4', boxShadow: i === 2 ? '0 0 10px #4ecdb4' : 'none' }}
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 1.5, delay: i * 0.1, repeat: Infinity }}
            />
          ))}
        </div>

        <p className="leading-7 sm:leading-8 mb-10 text-sm sm:text-base" style={{ color: '#8ecfc4' }}>
          A new home is a place where beautiful memories begin.
          Send your love, blessings and warm wishes to the happy homeowners.
        </p>

        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05, y: -4, boxShadow: '0 20px 50px rgba(78,205,180,0.5), 0 0 0 1px #4ecdb4' }}
          whileTap={{ scale: 0.97, y: 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          className="relative inline-flex items-center justify-center gap-2 overflow-hidden font-medium uppercase tracking-widest text-[11px] sm:text-xs w-full sm:w-auto sm:px-12 py-4"
          style={{
            background: 'linear-gradient(135deg,#4ecdb4ee,#2ab89a88,#4ecdb4cc)',
            color: '#030f0d',
            boxShadow: '0 8px 28px rgba(78,205,180,0.4), inset 0 1px 0 rgba(255,255,255,0.28)',
            borderRadius: '4px',
            minHeight: '52px'
          }}
        >
          <motion.span
            className="absolute inset-0 -skew-x-12"
            style={{ background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.22),transparent)' }}
            animate={{ x: ['-120%', '220%'] }}
            transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.2 }}
          />
          <Heart size={15} />
          Send Your Blessings
          <Send size={13} />
        </motion.a>
      </motion.div>
    </section>
  )
}
