import React, { useRef, useState,useEffect } from 'react'
import Homeparallax from './components/Homeparallax'
import Satellite from './components/Satellite'
import bglayer from './assets/images/space_1.svg'
import { ReactLenis, useLenis } from 'lenis/react'
import { motion } from 'motion/react'
import Startup from './components/Startup'
import Contact from './components/Contact'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Customcursor from './components/Customcursor'


const App = () => {
  const [loading, setLoading] = useState(true)
  const lenis = useLenis(({ scroll }) => {

  })
  const contactref = useRef()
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
    <div className='grid justify-center items-center overflow-scroll cursor-auto'>
      {loading ? 
        <motion.div exit={{opacity:0,scale:0}} className='bg-black w-[100vw] h-[100vh] cursor-none'>
          <Startup setLoading={setLoading} />
        </motion.div> 
        :
        <ReactLenis root>
          {isDesktop && <Customcursor />}
          <Navbar contactref={contactref}/>
          <div className='relative w-full' style={{ backgroundImage: `url(${bglayer})`, backgroundSize: 'cover', backgroundRepeat: 'no-repeat', backgroundPosition: 'center', }}>
            <Homeparallax />
            <Satellite />
            <Contact contactref={contactref} />
            <Footer />
          </div>
        </ReactLenis>
      }
    </div>
  )
}

export default App
