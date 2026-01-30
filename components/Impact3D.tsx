
import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Cylinder, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

interface Impact3DProps {
  creditLevel: number;
}

// Fix: Define an explicit interface for SeaCreature props to satisfy React's JSX requirements
interface SeaCreatureProps {
  position: [number, number, number];
  color: string;
  speed: number;
}

const SeaCreature: React.FC<SeaCreatureProps> = ({ position, color, speed }) => {
  const ref = useRef<THREE.Group>(null!);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    ref.current.position.x = position[0] + Math.sin(t * speed) * 2;
    ref.current.position.y = position[1] + Math.cos(t * speed) * 0.5;
  });

  return (
    <group ref={ref}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.2, 0.5, 8]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </group>
  );
};

const Impact3D: React.FC<Impact3DProps> = ({ creditLevel }) => {
  // Logic: more credits = cleaner water (lighter blue) and more creatures
  const waterColor = creditLevel > 500 ? "#0ea5e9" : "#1e40af";
  const numCreatures = Math.min(Math.floor(creditLevel / 100), 10);

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 2, 8]} />
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#ffffff" />
      
      {/* Water Cylinder Container */}
      <Cylinder args={[5, 5, 4, 32]} rotation={[0, 0, 0]} position={[0, -1, 0]}>
        <meshStandardMaterial color={waterColor} transparent opacity={0.3} side={THREE.DoubleSide} />
      </Cylinder>

      {/* Sea Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3, 0]}>
        <circleGeometry args={[5, 32]} />
        <meshStandardMaterial color="#fef3c7" />
      </mesh>

      {/* Dynamic Creatures */}
      {[...Array(numCreatures)].map((_, i) => (
        <SeaCreature 
          key={i} 
          position={[(Math.random() - 0.5) * 6, (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 4]} 
          color={i % 2 === 0 ? "#22c55e" : "#f59e0b"} 
          speed={0.5 + Math.random()}
        />
      ))}

      {/* Floating Debris (Decreases as credits increase) */}
      {[...Array(Math.max(10 - numCreatures, 0))].map((_, i) => (
        <Float key={`debris-${i}`} speed={1.5} rotationIntensity={2} floatIntensity={1}>
          <mesh position={[(Math.random() - 0.5) * 8, Math.random() * 2, (Math.random() - 0.5) * 8]}>
            <boxGeometry args={[0.2, 0.2, 0.2]} />
            <meshStandardMaterial color="#4b5563" />
          </mesh>
        </Float>
      ))}
    </>
  );
};

export default Impact3D;
