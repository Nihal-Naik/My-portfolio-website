import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Bounds, Center, Environment, OrbitControls, useGLTF } from "@react-three/drei";

const MODEL_URL = "/astronaut.glb";

function ProductModel() {
  const { scene } = useGLTF(MODEL_URL);
  return (
    <Center>
      <primitive
        object={scene}
        
      />
    </Center>
  );
}
useGLTF.preload(MODEL_URL);

const Astronaut = () => {
  return (
    <Canvas camera={{ position: [0, 1.2, 40], fov: 15 }} >
      <ambientLight intensity={0.8} />
      <Environment preset="studio" />
      <Suspense fallback={null}>
        <Bounds fit clip  margin={1.2}>
          <ProductModel />
        </Bounds>
      </Suspense>
      
    </Canvas>
  )
}

export default Astronaut