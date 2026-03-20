import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Points, PointMaterial, Sparkles } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

function StarCloud() {
  const pointsRef = useRef<THREE.Points>(null);
  const starPositions = new Float32Array(1800);

  for (let i = 0; i < starPositions.length; i += 3) {
    starPositions[i] = (Math.random() - 0.5) * 22;
    starPositions[i + 1] = (Math.random() - 0.5) * 22;
    starPositions[i + 2] = (Math.random() - 0.5) * 18;
  }

  useFrame((state) => {
    if (!pointsRef.current) {
      return;
    }

    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.025;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.08;
  });

  return (
    <Points ref={pointsRef} positions={starPositions} stride={3} frustumCulled>
      <PointMaterial color="#78f7ff" size={0.028} sizeAttenuation transparent depthWrite={false} />
    </Points>
  );
}

function OrbitalMesh({
  position,
  color,
  scale,
}: {
  position: [number, number, number];
  color: string;
  scale: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) {
      return;
    }

    meshRef.current.rotation.x = state.clock.elapsedTime * 0.18;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.12;
  });

  return (
    <Float speed={1.8} rotationIntensity={1.2} floatIntensity={1.6}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} wireframe />
      </mesh>
    </Float>
  );
}

export function CosmicBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 8], fov: 55 }}>
        <color attach="background" args={['#04030f']} />
        <fog attach="fog" args={['#04030f', 8, 18]} />
        <ambientLight intensity={0.8} />
        <pointLight position={[0, 0, 4]} intensity={10} color="#726bff" />
        <pointLight position={[5, -2, 4]} intensity={7} color="#78f7ff" />
        <StarCloud />
        <OrbitalMesh position={[-3.6, 2.2, -1.6]} color="#726bff" scale={0.75} />
        <OrbitalMesh position={[4.1, -2.6, -2]} color="#fb4cff" scale={0.55} />
        <Sparkles count={80} speed={0.5} opacity={0.45} color="#78f7ff" scale={12} size={2.5} />
      </Canvas>
    </div>
  );
}
