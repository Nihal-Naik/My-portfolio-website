import { lazy, Suspense, useState, useCallback, useEffect, useRef } from 'react'
import { useSelector } from 'react-redux'
import Loader from './Loader'

const Scene = lazy(() => import('./Scene'))
const Skills = lazy(() => import('./attributes/Skills'))
const Experience = lazy(() => import('./attributes/Experience'))
const Education = lazy(() => import('./attributes/Education'))
const Project = lazy(() => import('./attributes/Project'))

const Satellite = () => {
  const toggleskill = useSelector((state) => state.skill.value)
  const toggleexp = useSelector((state) => state.exp.value)
  const toggleed = useSelector((state) => state.education.value)
  const togglepro = useSelector((state) => state.project.value)

  const [ready, setReady] = useState(false)
  const handleReady = useCallback(() => setReady(true), [])
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  const [everSeen, setEverSeen] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (entry.isIntersecting) setEverSeen(true)
      },
      { rootMargin: '600px' }
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className='relative grid justify-center items-center mb:60 md:mb-70 h-screen w-full'>
      {!ready && <Loader />}
      {everSeen && (
        <Suspense fallback={null}>
          <Scene onReady={handleReady} active={inView} />
        </Suspense>

      )}
      <Suspense fallback={null}>
        {toggleskill && <Skills />}
        {toggleexp && <Experience />}
        {toggleed && <Education />}
        {togglepro && <Project />}
      </Suspense>
    </div>
  )
}

export default Satellite