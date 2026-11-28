import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion'
import { Camera, Sparkles, X, ChevronLeft, ChevronRight } from 'lucide-react'

const images = [
  { title: 'A Beautiful Beginning', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85' },
  { title: 'Our Dream Home',        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85' },
  { title: 'A Place Called Home',   image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85' },
]

function TiltCard({ children, onClick }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useTransform(y, [-60, 60], [12, -12])
  const rotateY = useTransform(x, [-60, 60], [-12, 12])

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
      onClick={onClick}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      whileHover={{ scale: 1.03, z: 30 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      className="cursor-pointer w-full"
    >
      {children}
    </motion.div>
  )
}

export default function HouseGallery() {
  const [selected, setSelected] = useState(null)
  const prev = () => setSelected(i => (i === 0 ? images.length - 1 : i - 1))
  const next = () => setSelected(i => (i === images.length - 1 ? 0 : i + 1))

  useEffect(() => {
    if (selected === null) return
    const fn = (e) => {
      if (e.key === 'Escape') setSelected(null)
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [selected])

  return (
    <section
      id="gallery"
      className="centered-page-section relative w-full"
      style={{ background: 'linear-gradient(180deg,#f5ede0 0%,#ead9c4 50%,#deccb0 100%)' }}
    >
      <div className="w-full max-w-5xl mx-auto px-6 sm:px-8 text-center">

        <motion.div animate={{ rotateZ: [0, 15, -15, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 4, repeat: Infinity }} className="inline-block mb-5">
          <Camera size={28} style={{ color: '#8b6840', filter: 'drop-shadow(0 0 10px #8b684088)' }} />
        </motion.div>

        <p className="uppercase tracking-[0.35em] text-[10px] sm:text-xs mb-4" style={{ color: '#8b6840' }}>
          A Glimpse Of Our Home
        </p>
        <h2 className="font-serif leading-tight mb-12"
          style={{ fontSize: 'clamp(1.8rem,5vw,3.8rem)', color: '#2c1f0e' }}>
          Our Little Paradise
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6" style={{ perspective: '1000px' }}>
          {images.map((item, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12, type: 'spring' }}
            >
              <TiltCard onClick={() => setSelected(i)}>
                <div className="relative overflow-hidden rounded-md"
                  style={{ boxShadow: '0 24px 60px rgba(44,31,14,0.25), 0 0 0 1px rgba(139,104,64,0.18)' }}>
                  <div className="aspect-[4/5] overflow-hidden">
                    <motion.img
                      src={item.image} alt={item.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>
                  <div className="absolute inset-0"
                    style={{ background: 'linear-gradient(to top,rgba(44,31,14,0.88) 0%,transparent 55%)' }} />
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-left">
                    <Sparkles size={16} className="mb-2" style={{ color: '#c9a96e' }} />
                    <h3 className="font-serif text-lg sm:text-xl text-white leading-snug">{item.title}</h3>
                    <p className="text-[10px] mt-1 uppercase tracking-widest" style={{ color: '#d6c4a5' }}>
                      Tap To Explore
                    </p>
                  </div>
                  <div className="absolute inset-0 pointer-events-none rounded-md"
                    style={{ background: 'linear-gradient(135deg,rgba(255,255,255,0.07) 0%,transparent 50%)' }} />
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center"
            style={{ background: 'rgba(0,0,0,0.96)', padding: '60px 16px 24px' }}
            onClick={() => setSelected(null)}
          >
            {/* close */}
            <button
              type="button" aria-label="Close"
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 p-2 rounded-full flex items-center justify-center"
              style={{ color: 'rgba(255,255,255,0.65)', border: '1px solid rgba(255,255,255,0.15)', minWidth: 40, minHeight: 40 }}
            >
              <X size={20} />
            </button>

            {/* prev */}
            <button
              type="button" aria-label="Previous"
              onClick={e => { e.stopPropagation(); prev() }}
              className="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 p-2 rounded-full flex items-center justify-center"
              style={{ color: 'rgba(255,255,255,0.65)', border: '1px solid rgba(255,255,255,0.12)', minWidth: 44, minHeight: 44 }}
            >
              <ChevronLeft size={28} />
            </button>

            {/* image */}
            <div className="w-full max-w-3xl text-center" onClick={e => e.stopPropagation()}>
              <motion.img
                key={selected}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, type: 'spring' }}
                src={images[selected].image}
                alt={images[selected].title}
                className="w-full object-contain mx-auto rounded-sm"
                style={{ maxHeight: '65vh', boxShadow: '0 32px 100px rgba(0,0,0,0.8)' }}
              />
              <h3 className="font-serif text-xl sm:text-2xl mt-5" style={{ color: '#f4ebdd' }}>
                {images[selected].title}
              </h3>
              <p className="text-xs mt-2 tracking-widest" style={{ color: '#c9a96e' }}>
                {selected + 1} / {images.length}
              </p>
            </div>

            {/* next */}
            <button
              type="button" aria-label="Next"
              onClick={e => { e.stopPropagation(); next() }}
              className="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 p-2 rounded-full flex items-center justify-center"
              style={{ color: 'rgba(255,255,255,0.65)', border: '1px solid rgba(255,255,255,0.12)', minWidth: 44, minHeight: 44 }}
            >
              <ChevronRight size={28} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
