import { lazy, Suspense } from 'react'
import { useSelector } from 'react-redux'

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

  return (
    <div className='relative grid justify-center items-center mb:60 md:mb-70 h-screen w-full'>
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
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