// src/components/3d/CursorGlow3D.jsx
import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

function FollowerOrb() {
  const meshRef = useRef();
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Normalize mouse coordinates to Three.js screen space [-1, 1]
      mouse.current.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame(() => {
    if (!meshRef.current) return;

    // Smoothly interpolate (lerp) position towards target mouse position
    mouse.current.x += (mouse.current.targetX * 5 - mouse.current.x) * 0.05;
    mouse.current.y += (mouse.current.targetY * 3 - mouse.current.y) * 0.05;

    meshRef.current.position.x = mouse.current.x;
    meshRef.current.position.y = mouse.current.y;
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -1]}>
      <sphereGeometry args={[0.8, 32, 32]} />
      <meshBasicMaterial color="#6366f1" transparent opacity={0.15} />
    </mesh>
  );
}

export default function CursorGlow3D() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <FollowerOrb />
      </Canvas>
    </div>
  );
}