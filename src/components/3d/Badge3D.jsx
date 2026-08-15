// src/components/3d/Badge3D.jsx
import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

function StarBadge() {
  const starRef = useRef();

  useFrame((state, delta) => {
    if (starRef.current) {
      starRef.current.rotation.y += delta * 1.5;
    }
  });

  return (
    <Float speed={3} floatIntensity={1}>
      <group ref={starRef}>
        {/* Glowing Star Body */}
        <mesh scale={0.9}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#f59e0b"
            emissiveIntensity={0.6}
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
        {/* Surrounding Energy Ring */}
        <mesh rotation-x={Math.PI / 2} scale={1.3}>
          <torusGeometry args={[0.9, 0.04, 16, 64]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.8} />
        </mesh>
      </group>
    </Float>
  );
}

export default function Badge3D({ className = "w-32 h-32" }) {
  return (
    <div className={`relative ${className}`}>
      <Canvas camera={{ position: [0, 0, 3.5] }}>
        <ambientLight intensity={1} />
        <directionalLight position={[3, 3, 3]} intensity={2} />
        <StarBadge />
      </Canvas>
    </div>
  );
}