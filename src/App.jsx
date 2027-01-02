import { useState, useSyncExternalStore, lazy, Suspense } from 'react'
import { ReactLenis } from 'lenis/react'
import { AnimatePresence, motion } from 'motion/react'

import Homeparallax from './components/Homeparallax'
import Navbar from './components/Navbar'
import Startup from './components/Startup'
import Satellite from './components/Satellite'
import bglayer from './assets/images/space_1.webp'


import Footer from './components/Footer'

const Customcursor = lazy(() => import('./components/Customcursor'))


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


const CursorLayer = () => {
  const isDesktop = useSyncExternalStore(subscribe, getSnapshot)

  if (!isDesktop) return null

  return (
    <Suspense fallback={null}>
      <Customcursor />
    </Suspense>
  )
}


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

    <div className="relative min-h-screen w-full overflow-x-hidden">
      <CursorLayer />

      <div className="relative w-full" style={backgroundStyle}>
        <Navbar />
        <Homeparallax />
        <Suspense fallback={<div/>}>
          <Satellite />

        </Suspense>
          <Footer />
        
      </div>

      <StartupOverlay />
    </div>
  </ReactLenis>
)

export default App
