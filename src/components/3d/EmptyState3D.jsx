import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';

function InteractiveBox() {
  const boxRef = useRef();

  useFrame((state, delta) => {
    boxRef.current.rotation.y += delta * 0.4;
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <mesh ref={boxRef}>
        <boxGeometry args={[1.6, 1.6, 1.6]} />
        <meshStandardMaterial
          color="#6366f1"
          metalness={0.2}
          roughness={0.1}
          wireframe
        />
      </mesh>
    </Float>
  );
}

export default function EmptyState3D() {
  return (
    <div className="w-32 h-32 cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 4] }}>
        <ambientLight intensity={1} />
        <directionalLight position={[5, 5, 5]} />
        <InteractiveBox />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
      </Canvas>
    </div>
  );
}