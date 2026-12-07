import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, Float, PerspectiveCamera } from '@react-three/drei';

const GravityObject = ({ position, color, gravity }) => {
  return (
    <Float speed={2 * gravity} rotationIntensity={1} floatIntensity={1}>
      <mesh position={position}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
      </mesh>
    </Float>
  );
};

const GravityCanvas = ({ gravity = 1 }) => {
  return (
    <div className="w-full h-full min-h-[500px] rounded-2xl overflow-hidden shadow-2xl bg-slate-900">
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 5, 10]} />
        <OrbitControls enablePan={false} maxDistance={20} minDistance={5} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        <Suspense fallback={null}>
          <GravityObject position={[-2, 0, 0]} color="#3b82f6" gravity={gravity} />
          <GravityObject position={[2, 2, -2]} color="#ef4444" gravity={gravity} />
          <GravityObject position={[0, -2, 2]} color="#10b981" gravity={gravity} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default GravityCanvas;
