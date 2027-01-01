import { useState, useSyncExternalStore, lazy, Suspense } from 'react'
import { ReactLenis } from 'lenis/react'
import { AnimatePresence, motion } from 'motion/react'

import Homeparallax from './components/Homeparallax'
import Navbar from './components/Navbar'
import Startup from './components/Startup'
import Satellite from './components/Satellite'
import bglayer from './assets/images/space_1.svg'

const Footer = lazy(() => import('./components/Footer'))
// Touch devices never download the cursor code
const Customcursor = lazy(() => import('./components/Customcursor'))

// Created once, not on every render
const backgroundStyle = {
  backgroundImage: `url(${bglayer})`,
  backgroundSize: 'cover',
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center',
}

const finePointer = window.matchMedia('(pointer: fine)')

const subscribe = (onChange) => {
  finePointer.addEventListener('change', onChange)
  return () => finePointer.removeEventListener('change', onChange)
}

const getSnapshot = () => finePointer.matches

// State lives here, so a pointer change re-renders only the cursor
const CursorLayer = () => {
  const isDesktop = useSyncExternalStore(subscribe, getSnapshot)

  if (!isDesktop) return null

  return (
    <Suspense fallback={null}>
      <Customcursor />
    </Suspense>
  )
}

// State lives here, so finishing the intro doesn't re-render the whole page
const StartupOverlay = () => {
  const [loading, setLoading] = useState(true)

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="startup"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="fixed inset-0 z-[9999] bg-black"
        >
          <Startup setLoading={setLoading} />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

const App = () => (
  <ReactLenis root>
    <link rel="preload" as="image" href={bglayer} fetchPriority="high" />

    <div className="relative min-h-screen w-full overflow-x-hidden">
      <CursorLayer />

      <div className="relative w-full" style={backgroundStyle}>
        <Navbar />
        <Homeparallax />
        <Satellite />
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>

      <StartupOverlay />
    </div>
  </ReactLenis>
)

export default App
