import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';

function GoldenStar() {
  const starRef = useRef();

  useFrame((state, delta) => {
    starRef.current.rotation.y += delta * 1.5;
  });

  return (
    <Float speed={3} rotationIntensity={1.5} floatIntensity={1}>
      <mesh ref={starRef}>
        <octahedronGeometry args={[1.3, 0]} />
        <meshStandardMaterial
          color="#f59e0b"
          metalness={0.8}
          roughness={0.2}
          emissive="#fbbf24"
          emissiveIntensity={0.2}
        />
      </mesh>
    </Float>
  );
}

export default function TrophyModal3D({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4"
        >
          <motion.div
            initial={{ scale: 0.8, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 20 }}
            className="bg-slate-900/80 border border-slate-700/50 p-6 rounded-3xl text-center max-w-sm w-full shadow-2xl flex flex-col items-center"
          >
            <div className="w-48 h-48">
              <Canvas camera={{ position: [0, 0, 3.5] }}>
                <ambientLight intensity={1} />
                <directionalLight position={[5, 5, 5]} intensity={2} />
                <pointLight position={[-3, -3, -3]} color="#f59e0b" intensity={3} />
                <GoldenStar />
                <OrbitControls enableZoom={false} />
              </Canvas>
            </div>
            
            <h2 className="text-xl font-bold text-amber-400 mt-2">
              All Tasks Cleared! 🎉
            </h2>
            <p className="text-xs text-slate-400 mt-1 mb-6">
              You've completed everything on your list. Outstanding focus today!
            </p>

            <button
              onClick={onClose}
              className="w-full py-2.5 px-4 rounded-xl bg-linear-to-r from-amber-500 to-amber-600 text-slate-950 font-semibold text-sm hover:brightness-110 transition shadow-lg shadow-amber-500/20"
            >
              Keep Crushin' It
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}