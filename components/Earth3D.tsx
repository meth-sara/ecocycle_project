
import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

const Earth3D: React.FC = () => {
  const earthRef = useRef<THREE.Mesh>(null!);
  const atmosphereRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    earthRef.current.rotation.y = time * 0.1;
    atmosphereRef.current.rotation.y = time * 0.12;
  });

  return (
    <>
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#0ea5e9" />
      
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        {/* Core Earth */}
        <Sphere ref={earthRef} args={[2.5, 64, 64]}>
          <meshStandardMaterial 
            color="#1e293b" 
            emissive="#064e3b" 
            emissiveIntensity={0.5} 
            wireframe={true} 
            transparent={true} 
            opacity={0.3}
          />
        </Sphere>

        {/* Outer Glow / Continents Simulation */}
        <Sphere ref={atmosphereRef} args={[2.52, 64, 64]}>
          <MeshDistortMaterial
            color="#22c55e"
            speed={2}
            distort={0.2}
            radius={1}
            transparent={true}
            opacity={0.2}
          />
        </Sphere>

        {/* Active Transaction Nodes */}
        {[...Array(5)].map((_, i) => (
          <mesh key={i} position={[
            Math.sin(i * 1.5) * 3,
            Math.cos(i * 1.5) * 3,
            Math.sin(i * 2) * 3
          ]}>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshBasicMaterial color="#0ea5e9" />
          </mesh>
        ))}
      </Float>
    </>
  );
};

export default Earth3D;
