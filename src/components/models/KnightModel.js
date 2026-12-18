import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';

export const KnightModel = () => {
  const { scene } = useGLTF(process.env.PUBLIC_URL +'/models/knight/scene.gltf');

  return (
    <Canvas
      style={{ height: '100%', width: '100%' }}
      camera={{ position: [40, 0, 100], fov: 45 }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 10, 5]} intensity={1} />
      <Suspense fallback={null}>
        <primitive 
          object={scene} 
          scale={7}
          position={[0, 0, 0]} 
        />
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