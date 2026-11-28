
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Home, Sparkles } from 'lucide-react'

const links = [
  { name: 'Home', id: 'home' },
  { name: 'Details', id: 'details' },
  { name: 'Gallery', id: 'gallery' },
  { name: 'Wishes', id: 'wishes' },
  { name: 'RSVP', id: 'rsvp' }
]

function NavigationBar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const goToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })

    setOpen(false)
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 ${
        scrolled
          ? 'bg-[#151b19]/95 backdrop-blur-xl border-b border-[#c9a96e]/40 shadow-xl'
          : 'bg-[#151b19]/70 backdrop-blur-md border-b border-[#c9a96e]/20'
      }`}
    >

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 md:py-5 flex items-center justify-between">

        {/* Logo */}
        <button
          onClick={() => goToSection('home')}
          className="flex items-center gap-2 sm:gap-3 text-[#c9a96e]"
          aria-label="Go to home section"
        >
          <Home size={21} />

          <span className="uppercase tracking-[0.15em] sm:tracking-[0.25em] text-[10px] sm:text-xs whitespace-nowrap">
            Our New Home
          </span>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-5 lg:gap-8">

          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => goToSection(link.id)}
              className="relative text-[#d6c4a5] text-xs uppercase tracking-widest hover:text-[#c9a96e] transition-colors group"
            >
              {link.name}

              <span className="absolute -bottom-2 left-0 w-0 h-px bg-[#c9a96e] group-hover:w-full transition-all duration-300" />
            </button>
          ))}

        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex items-center justify-center w-10 h-10 rounded-full border border-[#c9a96e]/30 text-[#c9a96e] hover:bg-[#c9a96e]/10 transition-colors"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden bg-[#151b19]/98 backdrop-blur-xl border-t border-[#c9a96e]/20"
          >

            <div className="flex flex-col items-center py-7 gap-6">

              <Sparkles className="text-[#c9a96e]" size={20} />

              {links.map((link, index) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                  onClick={() => goToSection(link.id)}
                  className="text-[#d6c4a5] text-xs uppercase tracking-[0.25em] hover:text-[#c9a96e] transition-colors py-1"
                >
                  {link.name}
                </motion.button>
              ))}

              <p className="text-[#c9a96e]/60 text-[9px] uppercase tracking-[0.3em] mt-2">
                A New Home • A New Beginning
              </p>

            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  )
}

export default NavigationBar
