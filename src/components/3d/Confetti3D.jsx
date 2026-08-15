// src/components/3d/Confetti3D.jsx
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

function ConfettiParticles({ count = 80 }) {
  const groupRef = useRef();

  // Generate random shapes, colors, and velocities for each confetti piece
  const particles = useMemo(() => {
    const colors = ['#818cf8', '#38bdf8', '#fbbf24', '#f43f5e', '#34d399'];
    return Array.from({ length: count }, () => ({
      position: [(Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2],
      velocity: [
        (Math.random() - 0.5) * 0.08,
        Math.random() * 0.1 + 0.04,
        (Math.random() - 0.5) * 0.08,
      ],
      rotationSpeed: [(Math.random() - 0.5) * 0.2, (Math.random() - 0.5) * 0.2, (Math.random() - 0.5) * 0.2],
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 0.15 + Math.random() * 0.15,
    }));
  }, [count]);

  useFrame(() => {
    if (!groupRef.current) return;
    groupRef.current.children.forEach((child, index) => {
      const p = particles[index];
      // Move position by velocity
      child.position.x += p.velocity[0];
      child.position.y += p.velocity[1];
      child.position.z += p.velocity[2];

      // Gravity effect
      p.velocity[1] -= 0.0018;

      // Rotate pieces
      child.rotation.x += p.rotationSpeed[0];
      child.rotation.y += p.rotationSpeed[1];
      child.rotation.z += p.rotationSpeed[2];
    });
  });

  return (
    <group ref={groupRef}>
      {particles.map((p, i) => (
        <mesh key={i} position={p.position} scale={p.size}>
          <boxGeometry args={[1, 1, 0.2]} />
          <meshBasicMaterial color={p.color} transparent opacity={0.85} />
        </mesh>
      ))}
    </group>
  );
}

export default function Confetti3D({ isActive = false }) {
  if (!isActive) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={1.5} />
        <ConfettiParticles count={100} />
      </Canvas>
    </div>
  );
}