import { useState, useEffect, lazy, Suspense } from 'react'
import { ReactLenis } from 'lenis/react'
import { AnimatePresence, motion } from 'motion/react'

import Homeparallax from './components/Homeparallax'
import Navbar from './components/Navbar'
import Startup from './components/Startup'
import bglayer from './assets/images/space_1.svg'

const Satellite = lazy(() => import('./components/Satellite'))
const Footer = lazy(() => import('./components/Footer'))
const Customcursor = lazy(() => import('./components/Customcursor'))

const App = () => {
  const [loading, setLoading] = useState(true)
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)')

    const handleChange = () => {
      setIsDesktop(mediaQuery.matches)
    }

    handleChange()
    mediaQuery.addEventListener('change', handleChange)

    return () => {
      mediaQuery.removeEventListener('change', handleChange)
    }
  }, [])

  return (
    <ReactLenis root>
      <div className="relative min-h-screen w-full overflow-x-hidden">

        
        {isDesktop && (
          <Suspense fallback={null}>
            <Customcursor />
          </Suspense>
        )}

        <div
          className="relative w-full"
          style={{
            backgroundImage: `url(${bglayer})`,
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
          }}
        >
          <Navbar />

          <Homeparallax />

          <Suspense fallback={null}>
            <Satellite />
            <Footer />
          </Suspense>
        </div>

        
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

      </div>
    </ReactLenis>
  )
}

export default App