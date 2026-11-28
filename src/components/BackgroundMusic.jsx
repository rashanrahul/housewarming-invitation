
import { useState, useRef, useEffect } from 'react'
import { Music, VolumeX } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

function BackgroundMusic() {
  const [playing, setPlaying] = useState(false)
  const [showHint, setShowHint] = useState(true)
  const audioRef = useRef(null)
  const triedRef = useRef(false)

  const reportPlaybackError = (error) => {
    if (error?.name !== 'NotAllowedError') {
      console.error('Unable to play the housewarming music:', error)
    }
  }

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handlePlay = () => {
      setPlaying(true)
      setShowHint(false)
    }
    const handlePause = () => setPlaying(false)
    const playAudio = () => {
      audio.play().catch(reportPlaybackError)
    }

    audio.addEventListener('play', handlePlay)
    audio.addEventListener('pause', handlePause)

    if (!triedRef.current) {
      triedRef.current = true
      playAudio()
    }

    const onInteract = () => {
      if (audio.paused) playAudio()
      document.removeEventListener('click', onInteract)
      document.removeEventListener('touchstart', onInteract)
    }

    document.addEventListener('click', onInteract)
    document.addEventListener('touchstart', onInteract)

    return () => {
      audio.removeEventListener('play', handlePlay)
      audio.removeEventListener('pause', handlePause)
      document.removeEventListener('click', onInteract)
      document.removeEventListener('touchstart', onInteract)
    }
  }, [])

  const toggleMusic = async () => {
    if (!audioRef.current) return
    if (!audioRef.current.paused) {
      audioRef.current.pause()
    } else {
      try {
        await audioRef.current.play()
      } catch (error) {
        reportPlaybackError(error)
      }
    }
  }

  return (
    <>
      <audio ref={audioRef} loop src="/music/housewarming-music.mp3" />

      {/* Tap to play hint */}
      <AnimatePresence>
        {showHint && !playing && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ delay: 1.5, duration: 0.6 }}
            className="fixed bottom-20 right-4 sm:right-6 z-50 text-[#c9a96e]/70 text-[9px] tracking-widest uppercase"
          >
            ♪ Tap anywhere for music
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={toggleMusic}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center gap-2 rounded-full border border-[#c9a96e] bg-[#151b19]/90 px-3 sm:px-5 py-3 text-[#c9a96e] shadow-xl backdrop-blur-md hover:bg-[#c9a96e] hover:text-[#151b19] transition-colors"
      >
        {/* Pulsing ring when playing */}
        {playing && (
          <motion.span
            className="absolute inset-0 rounded-full border border-[#c9a96e]/50"
            animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
          />
        )}

        {playing
          ? <Music size={16} className="sm:w-[18px] sm:h-[18px]" />
          : <VolumeX size={16} className="sm:w-[18px] sm:h-[18px]" />
        }
        <span className="text-[10px] sm:text-xs uppercase tracking-wider whitespace-nowrap">
          {playing ? 'Music On' : 'Play Music'}
        </span>
      </motion.button>
    </>
  )
}

export default BackgroundMusic
