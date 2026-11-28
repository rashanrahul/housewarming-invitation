import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'

import BackgroundMusic from './components/BackgroundMusic'
import GoldenParticles from './components/GoldenParticles'
import LoadingScreen from './components/LoadingScreen'

import HouseIntro from './components/HouseIntro'
import DoorReveal from './components/DoorReveal'
import InvitationPage from './components/InvitationPage'

function App() {
  const [stage, setStage] = useState('intro')
  const [loading, setLoading] = useState(true)

  return (
    <main>
      <BackgroundMusic />

      <AnimatePresence>
        {loading && (
          <LoadingScreen onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {!loading && (
        <>
          <GoldenParticles />

          {stage === 'intro' && (
            <HouseIntro onEnter={() => setStage('doors')} />
          )}

          {stage === 'doors' && (
            <DoorReveal onComplete={() => setStage('invitation')} />
          )}

          {stage === 'invitation' && (
            <InvitationPage />
          )}
        </>
      )}
    </main>
  )
}

export default App
