import { Canvas } from '@react-three/fiber'
import { Suspense, useEffect } from 'react'
import { Model } from '../models/Model'

function Ready({ onReady }) {
  useEffect(() => {
    onReady()
  }, [onReady])
  return null
}

const Scene = ({ onReady,active }) => (
  <Canvas
    camera={{ position: [0, 0, 25], fov: 60 }}
    frameloop={active ? 'always' : 'never'}
    dpr={[1, 1.5]}
    style={{ width: '100vw', height: '120vh' }}
    className='touch-pan-y z-3 absolute top-35 sm:top-0 h-full w-full -left-6 -translate-x-10 md:-translate-x-0 translate-y-[-18rem] md:translate-y-[-5rem] scale-120 sm:scale-80 md:scale-120 lg:scale-100'
  >
    <ambientLight intensity={10} />
    <directionalLight color='blue' position={[0, 5, 5]} intensity={10} />
    <Suspense fallback={null}>
      <Model />
      <Ready onReady={onReady} />
    </Suspense>
  </Canvas>
)

export default Scene