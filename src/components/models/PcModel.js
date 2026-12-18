import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, Bounds } from '@react-three/drei';

export const PcModel = () => {
  const { scene } = useGLTF(process.env.PUBLIC_URL +'/models/pc/scene.gltf');

  return (
    <Canvas
      style={{ height: '100%', width: '100%' }}
      camera={{ position: [40, 10, 40], fov: 45 }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 10, 5]} intensity={1} />
    
      <Suspense fallback={null}>
        {}
        <Bounds fit margin={1.2}>
          <primitive 
            object={scene} 
            scale={0.5}
            position={[0, 0, 0]}
          />
        </Bounds>
      </Suspense>

      <OrbitControls
        enableZoom={false} 
        enablePan={false} 
        autoRotate 
        autoRotateSpeed={1}
        rotateSpeed={1}
      />
    </Canvas>
  );
};
