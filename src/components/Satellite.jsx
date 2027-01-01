import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { Model } from '../models/Model'
import Skills from './attributes/Skills'
import { useSelector } from 'react-redux'
import Experience from './attributes/Experience'
import Education from './attributes/Education'
import Project from './attributes/Project'
import { style } from 'motion/react-client'


const Satellite = () => {
  const toggleskill=useSelector((state)=>state.skill.value)
  const toggleexp=useSelector((state)=>state.exp.value)
  const toggleed=useSelector((state)=>state.education.value)
  const togglepro=useSelector((state)=>state.project.value)


  return (
    <div className='relative grid justify-center items-center mb:60 md:mb-70 h-screen w-full'>
      <Canvas camera={{ position: [0, 0, 25], fov: 60 } } style={{width:'100vw',height:'120vh'}}
      className=' touch-pan-y z-3 absolute top-35 sm:top-0 h-full w-full -left-6 -translate-x-10  md:-translate-x-0 translate-y-[-18rem] md:translate-y-[-5rem] scale-120 sm:scale-80 md:scale-120 lg:scale-100'
    >
        <ambientLight intensity={10} />
        <directionalLight color='blue' position={[0, 5, 5]} intensity={10} />
        <Suspense>
          <Model />
        </Suspense>
      </Canvas>
      {toggleskill && <Skills /> }
      {toggleexp && <Experience />}
      {toggleed && <Education />}
      {togglepro && <Project />}
    </div>
      
  )
}

export default Satellite
