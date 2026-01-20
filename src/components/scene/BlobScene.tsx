"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Sphere } from "@react-three/drei";
import { useAppStore } from "@/store/appStore";
import { useRef } from "react";
import * as THREE from "three";

// The AI Blob logic
function BlobMesh() {
  const meshRef = useRef<THREE.Mesh>(null!);
  const appState = useAppStore((s) => s.appState);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    // Ускорение при обработке
    const speed = appState === 'listening' || appState === 'processing' ? 2.0 : 0.4;
    
    meshRef.current.rotation.x = time * 0.2 * speed;
    meshRef.current.rotation.y = time * 0.3 * speed;
  });

  // Золотой цвет в режиме решения
  const isGold = appState === 'decision' || appState === 'executed';
  const color = isGold ? "#D4AF37" : "#C0C0C0"; 

  return (
    <Sphere args={[1, 128, 128]} ref={meshRef} scale={1.8}>
      <MeshDistortMaterial
        color={color}
        attach="material"
        distort={0.45} // Эффект жидкости
        speed={appState === 'listening' ? 3 : 1.5}
        roughness={0.2}
        metalness={0.9} // Хром/Золото
      />
    </Sphere>
  );
}

export default function BlobScene() {
  return (
    <Canvas camera={{ position: [0, 0, 4.5] }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} color="#fff" />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#D4AF37" />
      <BlobMesh />
    </Canvas>
  );
}