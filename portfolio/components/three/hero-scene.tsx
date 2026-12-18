"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function TorusKnot() {
  const meshRef = useRef<THREE.Mesh>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useFrame(({ camera }) => {
    if (!meshRef.current) return;

    // Idle rotation
    meshRef.current.rotation.x += 0.001;
    meshRef.current.rotation.y += 0.002;

    // Cursor follow with damping
    const targetX = (mouse.x - 0.5) * 0.5;
    const targetY = (mouse.y - 0.5) * 0.5;

    meshRef.current.rotation.x += (targetY - meshRef.current.rotation.x) * 0.05;
    meshRef.current.rotation.y += (targetX - meshRef.current.rotation.y) * 0.05;
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouse({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <mesh ref={meshRef} scale={1.2}>
      <torusKnotGeometry args={[1, 0.4, 100, 16]} />
      <meshStandardMaterial
        color="#00d9ff"
        roughness={0.2}
        metalness={0.5}
        envMapIntensity={1.5}
      />
    </mesh>
  );
}

function FloatingParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const particles = useRef<THREE.BufferGeometry | null>(null);

  useEffect(() => {
    if (!particles.current) {
      const geometry = new THREE.BufferGeometry();
      const count = 50;
      const posArray = new Float32Array(count * 3);

      for (let i = 0; i < count * 3; i += 3) {
        posArray[i] = (Math.random() - 0.5) * 10;
        posArray[i + 1] = (Math.random() - 0.5) * 10;
        posArray[i + 2] = (Math.random() - 0.5) * 10;
      }

      geometry.setAttribute("position", new THREE.BufferAttribute(posArray, 3));
      particles.current = geometry;
    }
  }, []);

  useFrame(() => {
    if (!pointsRef.current || !particles.current) return;

    const positions = particles.current.attributes.position.array as Float32Array;

    for (let i = 0; i < positions.length; i += 3) {
      positions[i + 1] += 0.02;

      if (positions[i + 1] > 5) {
        positions[i + 1] = -5;
      }
    }

    particles.current.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} geometry={particles.current!}>
      <pointsMaterial size={0.1} color="#c084fc" sizeAttenuation transparent />
    </points>
  );
}

export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 3], fov: 50 }}
      className="w-full h-full"
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <Environment preset="night" />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00d9ff" />
      <pointLight position={[-10, -10, 10]} intensity={0.5} color="#c084fc" />

      <TorusKnot />
      <FloatingParticles />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={2}
      />
    </Canvas>
  );
}
