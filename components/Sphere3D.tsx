'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

function GlassSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    const { clock } = state;
    if (meshRef.current) {
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.12;
      meshRef.current.rotation.x = clock.getElapsedTime() * 0.06;
    }
  });

  return (
    <Sphere ref={meshRef} args={[1.5, 64, 64]} scale={1.2}>
      <MeshDistortMaterial
        color="#3B82F6"
        attach="material"
        distort={0.4}
        speed={1.6}
        roughness={0.08}
        metalness={0.9}
        clearcoat={1.0}
        clearcoatRoughness={0.1}
        transmission={0.65}
        thickness={1.3}
      />
    </Sphere>
  );
}

function GlowHalo() {
  return (
    <mesh scale={2.4}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshBasicMaterial
        color="#8B5CF6"
        transparent
        opacity={0.12}
        side={THREE.BackSide}
      />
    </mesh>
  );
}

function FloatingParticles() {
  const count = 150;
  
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return pos;
  }, []);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.y = elapsed * 0.03;
      pointsRef.current.rotation.x = elapsed * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#06B6D4"
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function Sphere3D() {
  return (
    <div className="w-full h-full min-h-[350px] sm:min-h-[450px] md:min-h-[550px] relative flex items-center justify-center">
      <Canvas camera={{ position: [0, 0, 5], fof: 45 } as any}>
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1.6} color="#3B82F6" />
        <pointLight position={[-10, -10, -10]} intensity={0.9} color="#8B5CF6" />
        <directionalLight position={[0, 5, 0]} intensity={1.2} color="#06B6D4" />
        
        <GlassSphere />
        <GlowHalo />
        <FloatingParticles />
        
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.4} />
      </Canvas>
    </div>
  );
}
