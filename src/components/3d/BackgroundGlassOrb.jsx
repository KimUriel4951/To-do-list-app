import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useTheme } from '../../context/ThemeContext';

function SnowParticles({ count = 200, isDark }) {
  const meshRef = useRef();

  // Generate random positions and speed properties for snow particles
  const [positions, speeds, swayParams] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    const sway = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;     // X position
      pos[i * 3 + 1] = (Math.random() - 0.5) * 16; // Y position
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10; // Z position (depth)

      spd[i] = 0.01 + Math.random() * 0.02;         // Fall speed
      sway[i] = Math.random() * Math.PI * 2;       // Sway offset
    }

    return [pos, spd, sway];
  }, [count]);

  // Animate gentle snowfall & horizontal drift
  useFrame((state) => {
    if (!meshRef.current) return;
    const posAttr = meshRef.current.geometry.attributes.position;
    const time = state.clock.getElapsedTime();

    for (let i = 0; i < count; i++) {
      // Move Y downwards
      posAttr.array[i * 3 + 1] -= speeds[i];

      // Add soft horizontal sway motion (snow effect)
      posAttr.array[i * 3] += Math.sin(time + swayParams[i]) * 0.003;

      // Reset particle to top when it falls past screen bottom
      if (posAttr.array[i * 3 + 1] < -8) {
        posAttr.array[i * 3 + 1] = 8;
        posAttr.array[i * 3] = (Math.random() - 0.5) * 16;
      }
    }

    posAttr.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color={isDark ? '#ffffff' : '#0f172a'} // White snow in Dark mode, Dark/Black snow in Light mode
        transparent
        opacity={isDark ? 0.6 : 0.4}
        sizeAttenuation
      />
    </points>
  );
}

export default function BackgroundGlassOrb() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
        <SnowParticles count={220} isDark={isDark} />
      </Canvas>
    </div>
  );
}