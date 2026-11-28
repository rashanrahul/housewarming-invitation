import { motion, useMotionValue, useTransform } from 'framer-motion'
import { useRef } from 'react'
import HouseGallery from './HouseGallery'
import GuestWishes from './GuestWishes'
import Countdown from './Countdown'
import Reveal from './Reveal'
import { MapPin, CalendarDays, Clock, Heart, Home, Sparkles, Navigation } from 'lucide-react'

const event = {
  host1: 'Tharindu',
  host2: 'Nimalsha',
  date: 'December 20, 2026',
  time: '10:00 AM',
  venue: 'Our New Home',
  address: 'Colombo, Sri Lanka'
}

const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${event.venue}, ${event.address}`)}`
const whatsappUrl = `https://wa.me/94707937390?text=${encodeURIComponent('Hello! I would like to confirm my attendance for your Housewarming Celebration.')}`

/* ── shared section wrapper ── */
function Section({ children, style, className = '' }) {
  return (
    <section
      className={`centered-page-section relative w-full overflow-hidden ${className}`}
      style={style}
    >
      {children}
    </section>
  )
}

/* ── centered content container ── */
function Center({ children, maxW = 'max-w-2xl', className = '' }) {
  return (
    <div className={`relative z-10 w-full ${maxW} mx-auto px-6 sm:px-8 text-center flex flex-col items-center ${className}`}>
      {children}
    </div>
  )
}

/* ── animated divider ── */
function Divider({ color = '#c9a96e' }) {
  return (
    <div className="flex items-center justify-center gap-2 my-7 w-full">
      <div className="h-px flex-1 max-w-[80px]" style={{ background: `linear-gradient(to right,transparent,${color})` }} />
      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: color, boxShadow: `0 0 10px ${color}` }} />
      <div className="h-px flex-1 max-w-[80px]" style={{ background: `linear-gradient(to left,transparent,${color})` }} />
    </div>
  )
}

/* ── 3D tilt card ── */
function TiltCard({ children, style = {}, className = '' }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useTransform(y, [-50, 50], [10, -10])
  const rotateY = useTransform(x, [-50, 50], [-10, 10])

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    x.set(e.clientX - r.left - r.width / 2)
    y.set(e.clientY - r.top - r.height / 2)
  }
  const onLeave = () => { x.set(0); y.set(0) }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', ...style }}
      whileHover={{ scale: 1.03, z: 20 }}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ── glow button — full width on mobile ── */
function GlowBtn({ href, onClick, children, color = '#c9a96e', textColor = '#0d1410' }) {
  const Tag = href ? motion.a : motion.button
  const extra = href ? { href, target: '_blank', rel: 'noopener noreferrer' } : { onClick }
  return (
    <Tag
      {...extra}
      whileHover={{ scale: 1.05, y: -4, boxShadow: `0 20px 50px ${color}55, 0 0 0 1px ${color}` }}
      whileTap={{ scale: 0.97, y: 0 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className="relative inline-flex items-center justify-center gap-2 overflow-hidden font-medium uppercase tracking-widest text-[11px] sm:text-xs w-full sm:w-auto sm:px-12 py-4"
      style={{
        background: `linear-gradient(135deg,${color}ee,${color}88,${color}cc)`,
        color: textColor,
        boxShadow: `0 8px 28px ${color}44, inset 0 1px 0 rgba(255,255,255,0.25)`,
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
      {children}
    </Tag>
  )
}

/* ── outline button ── */
function OutlineBtn({ href, children, color = '#c9a96e' }) {
  return (
    <motion.a
      href={href} target="_blank" rel="noopener noreferrer"
      whileHover={{ scale: 1.05, y: -3, boxShadow: `0 16px 40px ${color}44, 0 0 0 1px ${color}` }}
      whileTap={{ scale: 0.97, y: 0 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className="relative inline-flex items-center justify-center gap-2 overflow-hidden font-medium uppercase tracking-widest text-[11px] sm:text-xs w-full sm:w-auto sm:px-10 py-4"
      style={{
        border: `1px solid ${color}`,
        color,
        background: `${color}12`,
        boxShadow: `0 4px 20px ${color}22`,
        borderRadius: '4px',
        minHeight: '52px'
      }}
    >
      <motion.span
        className="absolute inset-0 -skew-x-12"
        style={{ background: `linear-gradient(90deg,transparent,${color}22,transparent)` }}
        animate={{ x: ['-120%', '220%'] }}
        transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.5 }}
      />
      {children}
    </motion.a>
  )
}

export default function InvitationPage() {
  return (
    <div className="w-full">

      {/* ══ HERO — deep forest green ══ */}
      <Section
        className="min-h-screen"
        style={{ background: 'linear-gradient(145deg,#071510 0%,#0e2318 40%,#071510 100%)' }}
      >
        <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=90"
          className="absolute inset-0 w-full h-full object-cover opacity-[0.15]" alt="" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom,#071510cc,#071510aa 50%,#071510)' }} />

        {[
          { w: 280, h: 280, top: '8%', left: '3%', color: '#c9a96e' },
          { w: 220, h: 220, top: '55%', left: '76%', color: '#4ecdb4' },
          { w: 180, h: 180, top: '72%', left: '12%', color: '#c9a96e' },
        ].map((o, i) => (
          <motion.div key={i} className="absolute rounded-full pointer-events-none"
            style={{ width: o.w, height: o.h, top: o.top, left: o.left, background: `radial-gradient(circle,${o.color}18 0%,transparent 70%)`, filter: 'blur(40px)' }}
            animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: 5 + i * 1.5, repeat: Infinity, delay: i }}
          />
        ))}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full"
        >
          <Center maxW="max-w-2xl">
            <motion.div animate={{ y: [0, -14, 0], filter: ['drop-shadow(0 0 10px #c9a96e66)', 'drop-shadow(0 0 28px #c9a96e)', 'drop-shadow(0 0 10px #c9a96e66)'] }}
              transition={{ duration: 4, repeat: Infinity }} className="mb-7">
              <Home size={48} style={{ color: '#c9a96e' }} />
            </motion.div>

            <p className="uppercase tracking-[0.35em] text-[10px] sm:text-xs mb-5" style={{ color: '#c9a96e' }}>
              With Joy In Our Hearts
            </p>

            <h1 className="font-serif leading-tight mb-5"
              style={{ fontSize: 'clamp(2.4rem,7vw,5.5rem)', color: '#f4ebdd', textShadow: '0 0 80px rgba(201,169,110,0.25)' }}>
              Our New Home
            </h1>

            <p className="tracking-[0.25em] uppercase text-[10px] sm:text-xs mb-6" style={{ color: '#d6c4a5' }}>
              A New Beginning • A New Memory
            </p>

            <Divider color="#c9a96e" />

            <h2 className="font-serif mb-3" style={{ fontSize: 'clamp(1.6rem,4vw,3rem)', color: '#f4ebdd' }}>
              {event.host1} & {event.host2}
            </h2>
            <p className="tracking-widest text-[10px] sm:text-xs uppercase mb-10" style={{ color: '#c9a96e' }}>
              Invite You To Celebrate Their New Home
            </p>

            <GlowBtn onClick={() => window.scrollBy({ top: window.innerHeight, behavior: 'smooth' })} color="#c9a96e">
              <Sparkles size={14} /> View Invitation
            </GlowBtn>
          </Center>
        </motion.div>
      </Section>

      {/* ══ MESSAGE — warm ivory ══ */}
      <Section
        style={{ background: 'linear-gradient(180deg,#fdf6ec 0%,#f5e8d0 50%,#eddfc4 100%)' }}
      >
        <Reveal>
          <Center maxW="max-w-2xl" className="py-4">
            <motion.div animate={{ rotateZ: [0, 15, -15, 0], scale: [1, 1.25, 1] }}
              transition={{ duration: 4, repeat: Infinity }} className="mb-6">
              <Sparkles size={28} style={{ color: '#a8874e', filter: 'drop-shadow(0 0 10px #a8874e88)' }} />
            </motion.div>

            <p className="uppercase tracking-[0.35em] text-[10px] sm:text-xs mb-5" style={{ color: '#a8874e' }}>
              A Heartfelt Invitation
            </p>

            <h2 className="font-serif leading-tight mb-6"
              style={{ fontSize: 'clamp(1.8rem,5vw,3.5rem)', color: '#2c1f0e' }}>
              A House Becomes A Home With Love
            </h2>

            <Divider color="#a8874e" />

            <p className="leading-8 text-sm sm:text-base" style={{ color: '#5a4a35' }}>
              A new chapter of our lives begins in a place we now call home.
              We would be delighted to share this special moment with you.
              Your presence and blessings would make our celebration even more meaningful.
            </p>
          </Center>
        </Reveal>
      </Section>

      {/* ══ EVENT DETAILS — midnight blue ══ */}
      <Section
        style={{ background: 'linear-gradient(145deg,#080d1e 0%,#0f1535 40%,#080d1e 100%)' }}
      >
        {/* stars */}
        {Array.from({ length: 28 }).map((_, i) => (
          <motion.div key={i} className="absolute rounded-full bg-white pointer-events-none"
            style={{ width: 1 + (i % 2), height: 1 + (i % 2), left: `${(i * 3.6) % 100}%`, top: `${(i * 7.3) % 100}%`, opacity: 0.25 }}
            animate={{ opacity: [0.1, 0.6, 0.1] }}
            transition={{ duration: 2 + (i % 3), repeat: Infinity, delay: i * 0.15 }}
          />
        ))}

        <Reveal>
          <div className="relative z-10 w-full max-w-4xl mx-auto px-6 sm:px-8 text-center">
            <p className="uppercase tracking-[0.35em] text-[10px] sm:text-xs mb-4" style={{ color: '#7b9fd4' }}>
              Save The Date
            </p>
            <h2 className="font-serif leading-tight mb-12"
              style={{ fontSize: 'clamp(2rem,5vw,4rem)', color: '#e8f0ff', textShadow: '0 0 60px rgba(123,159,212,0.25)' }}>
              Join Our Celebration
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5" style={{ perspective: '1000px' }}>
              {[
                { icon: <CalendarDays size={26} />, label: 'Date', value: event.date },
                { icon: <Clock size={26} />, label: 'Time', value: event.time },
                { icon: <MapPin size={26} />, label: 'Location', value: event.venue, sub: event.address, link: true },
              ].map((card, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 30, rotateX: -15 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6, type: 'spring' }}
                >
                  <TiltCard
                    className="p-7 sm:p-9 text-center h-full flex flex-col items-center"
                    style={{
                      background: 'linear-gradient(145deg,#ffffff0d,#ffffff05)',
                      border: '1px solid #7b9fd433',
                      boxShadow: '0 16px 50px #00000055, inset 0 1px 0 #ffffff0d',
                      borderRadius: '6px'
                    }}
                  >
                    <div className="mb-4" style={{ color: '#7b9fd4', filter: 'drop-shadow(0 0 8px #7b9fd488)' }}>
                      {card.icon}
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl mb-2" style={{ color: '#e8f0ff' }}>{card.label}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: '#a8c0e0' }}>{card.value}</p>
                    {card.sub && <p className="text-xs mt-1" style={{ color: '#6888b0' }}>{card.sub}</p>}
                    {card.link && (
                      <div className="mt-6 w-full">
                        <OutlineBtn href={mapUrl} color="#7b9fd4">
                          <Navigation size={13} /> Get Directions
                        </OutlineBtn>
                      </div>
                    )}
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>
      </Section>

      <Countdown />
      <HouseGallery />
      <GuestWishes />

      {/* ══ RSVP — deep burgundy ══ */}
      <Section
        style={{ background: 'linear-gradient(145deg,#1a0510 0%,#2e0a1e 40%,#1a0510 100%)' }}
      >
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at center,#8b225244 0%,transparent 65%)' }} />

        {[0, 1, 2].map(i => (
          <motion.div key={i} className="absolute pointer-events-none"
            style={{ left: `${15 + i * 35}%`, top: `${10 + i * 25}%`, opacity: 0.08 }}
            animate={{ y: [0, -18, 0], rotate: [0, 8, -8, 0] }}
            transition={{ duration: 4 + i, repeat: Infinity, delay: i * 1.2 }}
          >
            <Heart size={36 + i * 16} style={{ color: '#e8829a' }} />
          </motion.div>
        ))}

        <Reveal>
          <Center maxW="max-w-xl" className="py-4">
            <motion.div animate={{ scale: [1, 1.3, 1], rotateZ: [0, 10, -10, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }} className="mb-6">
              <Heart size={32} style={{ color: '#e8829a', filter: 'drop-shadow(0 0 16px #e8829a)' }} />
            </motion.div>

            <p className="uppercase tracking-[0.35em] text-[10px] sm:text-xs mb-4" style={{ color: '#e8829a' }}>
              Kindly Respond
            </p>
            <h2 className="font-serif leading-tight mb-6"
              style={{ fontSize: 'clamp(2rem,6vw,4rem)', color: '#fce8ef', textShadow: '0 0 60px rgba(232,130,154,0.2)' }}>
              Will You Join Us?
            </h2>
            <p className="leading-7 sm:leading-8 mb-10 text-sm sm:text-base" style={{ color: '#d4a0b0' }}>
              Your presence will make our special day even more memorable.
              Please confirm your attendance through WhatsApp.
            </p>

            <GlowBtn href={whatsappUrl} color="#25D366" textColor="#fff">
              ✓ Confirm Attendance
            </GlowBtn>
          </Center>
        </Reveal>
      </Section>

      {/* ══ CLOSING — warm amber ══ */}
      <Section
        style={{ background: 'linear-gradient(180deg,#1c0e04 0%,#2e1a08 40%,#1c0e04 100%)' }}
      >
        <Reveal>
          <Center maxW="max-w-xl" className="py-4">
            <motion.div animate={{ rotateZ: [0, 12, -12, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 3.5, repeat: Infinity }} className="mb-6">
              <Heart size={32} style={{ color: '#e8a060', filter: 'drop-shadow(0 0 16px #e8a060)' }} />
            </motion.div>

            <h2 className="font-serif leading-tight mb-5"
              style={{ fontSize: 'clamp(1.8rem,5vw,3.8rem)', color: '#fdf0e0', textShadow: '0 0 60px rgba(232,160,96,0.18)' }}>
              Your Presence Is Our Present
            </h2>

            <p className="tracking-[0.25em] text-[10px] sm:text-xs uppercase" style={{ color: '#c8956a' }}>
              We Can't Wait To Welcome You Home
            </p>

            <Divider color="#e8a060" />

            <p className="text-[10px] sm:text-xs tracking-[0.35em] uppercase" style={{ color: '#e8a06050' }}>
              Made With Love
            </p>
          </Center>
        </Reveal>
      </Section>

    </div>
  )
}
