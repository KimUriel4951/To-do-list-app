// src/components/3d/EarthSnowGlobe.jsx
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';
import * as THREE from 'three';

// 1. Generate an in-memory Earth texture on an HTML Canvas (No external URL needed)
function createEarthTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Deep Ocean Blue background
  ctx.fillStyle = '#1e3a8a';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Continent green/teal colors
  ctx.fillStyle = '#22c55e';

  // Stylized continents drawn procedurally
  const drawBlob = (x, y, rx, ry) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  };

  // North America
  drawBlob(250, 160, 90, 60);
  // South America
  drawBlob(320, 340, 50, 100);
  // Eurasia
  drawBlob(680, 150, 180, 80);
  // Africa
  drawBlob(560, 280, 70, 100);
  // Australia
  drawBlob(820, 360, 50, 40);

  // Polar Ice Caps (Top & Bottom)
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, canvas.width, 35);
  ctx.fillRect(0, canvas.height - 35, canvas.width, 35);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

function EarthPlanet() {
  const earthRef = useRef();
  
  // Memoize texture creation so it only runs once
  const earthTexture = useMemo(() => createEarthTexture(), []);

  useFrame((_, delta) => {
    if (earthRef.current) {
      earthRef.current.rotation.y += delta * 0.12;
    }
  });

  return (
    <group ref={earthRef}>
      {/* Earth Sphere */}
      <mesh scale={1.15}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial
          map={earthTexture}
          roughness={0.5}
          metalness={0.1}
        />
      </mesh>

      {/* Atmospheric Glow Sheen */}
      <mesh scale={1.18}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial
          color="#38bdf8"
          transparent
          opacity={0.15}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

function GlobeSnow({ count = 180 }) {
  const meshRef = useRef();

  const [positions, speeds, sway] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    const swy = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const r = 1.35 + Math.random() * 0.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = (Math.random() - 0.5) * 2.8;
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      spd[i] = 0.006 + Math.random() * 0.008;
      swy[i] = Math.random() * Math.PI * 2;
    }

    return [pos, spd, swy];
  }, [count]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const posAttr = meshRef.current.geometry.attributes.position;
    const time = state.clock.getElapsedTime();

    for (let i = 0; i < count; i++) {
      posAttr.array[i * 3 + 1] -= speeds[i];
      posAttr.array[i * 3] += Math.sin(time + sway[i]) * 0.002;

      if (posAttr.array[i * 3 + 1] < -1.4) {
        posAttr.array[i * 3 + 1] = 1.4;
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
        size={0.045}
        color="#ffffff"
        transparent
        opacity={0.9}
        sizeAttenuation
      />
    </points>
  );
}

function GlassGlobeShell() {
  return (
    <mesh scale={1.55}>
      <sphereGeometry args={[1, 48, 48]} />
      <meshPhysicalMaterial
        color="#818cf8"
        transparent
        opacity={0.2}
        roughness={0.05}
        transmission={0.9}
        thickness={0.5}
        ior={1.2}
        clearcoat={1}
        clearcoatRoughness={0.1}
      />
    </mesh>
  );
}

export default function EarthSnowGlobe({ className = "w-48 h-48" }) {
  return (
    <div className={`relative ${className}`}>
      <Canvas camera={{ position: [0, 0, 4.2] }}>
        <ambientLight intensity={1.8} />
        <directionalLight position={[5, 3, 5]} intensity={2.5} />
        <pointLight position={[-4, -2, -4]} color="#818cf8" intensity={2} />

        <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
          <group position={[0, -0.05, 0]}>
            <EarthPlanet />
            <GlobeSnow count={200} />
            <GlassGlobeShell />
          </group>
        </Float>

        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}