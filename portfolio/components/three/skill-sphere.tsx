"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface Skill {
  label: string;
  category: string;
}

const skillsData: Skill[] = [
  // Frontend
  { label: "React", category: "Frontend" },
  { label: "Next.js", category: "Frontend" },
  { label: "TypeScript", category: "Frontend" },
  { label: "Tailwind CSS", category: "Frontend" },
  { label: "Framer Motion", category: "Frontend" },
  { label: "React Router", category: "Frontend" },
  { label: "Vite", category: "Frontend" },
  { label: "HTML5", category: "Frontend" },

  // Backend
  { label: "Node.js", category: "Backend" },
  { label: "Express.js", category: "Backend" },
  { label: "REST APIs", category: "Backend" },
  { label: "API Design", category: "Backend" },
  { label: ".NET", category: "Backend" },

  // Database
  { label: "MySQL", category: "Database" },
  { label: "SQL", category: "Database" },
  { label: "Prisma ORM", category: "Database" },
  { label: "SQLite", category: "Database" },
  { label: "Schema Design", category: "Database" },

  // Auth & Security
  { label: "JWT", category: "Auth & Security" },
  { label: "bcryptjs", category: "Auth & Security" },
  { label: "RBAC", category: "Auth & Security" },
  { label: "Secure API", category: "Auth & Security" },

  // Tools
  { label: "Git", category: "Tools" },
  { label: "GitHub", category: "Tools" },
  { label: "Nginx", category: "Tools" },
  { label: "PM2", category: "Tools" },
  { label: "Tauri", category: "Tools" },
  { label: "jsPDF", category: "Tools" },
  { label: "Nodemailer", category: "Tools" },

  // Languages
  { label: "JavaScript", category: "Languages" },
  { label: "TypeScript", category: "Languages" },
  { label: "PHP", category: "Languages" },
];

function SkillPoint({ skill, position }: { skill: Skill; position: THREE.Vector3 }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useFrame(({ camera }) => {
    if (!meshRef.current) return;

    // Position text above point
    if (textRef.current && meshRef.current) {
      const screenPos = new THREE.Vector3();
      meshRef.current.getWorldPosition(screenPos);
      screenPos.project(camera);

      const x = (screenPos.x * window.innerWidth) / 2 + window.innerWidth / 2;
      const y = -(screenPos.y * window.innerHeight) / 2 + window.innerHeight / 2;

      textRef.current.style.transform = `translate(${x}px, ${y}px)`;
    }
  });

  return (
    <>
      <mesh ref={meshRef} position={position}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#00d9ff" emissive="#00d9ff" emissiveIntensity={0.5} />
      </mesh>
    </>
  );
}

function SkillSphere({ selectedCategory }: { selectedCategory: string }) {
  const groupRef = useRef<THREE.Group>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const rotation = useRef({ x: 0, y: 0 });

  const filteredSkills =
    selectedCategory === "All"
      ? skillsData
      : skillsData.filter((s) => s.category === selectedCategory);

  // Position skills in sphere
  const positions = filteredSkills.map((_, i) => {
    const phi = Math.acos(-1 + (2 * i) / filteredSkills.length);
    const theta = Math.sqrt(filteredSkills.length * Math.PI) * phi;
    return new THREE.Vector3(
      Math.cos(theta) * Math.sin(phi) * 2,
      Math.sin(theta) * Math.sin(phi) * 2,
      Math.cos(phi) * 2
    );
  });

  useFrame(() => {
    if (!groupRef.current) return;

    // Auto-rotate when not dragging and not hovering
    if (!isDragging && !isHovering) {
      groupRef.current.rotation.x += 0.001;
      groupRef.current.rotation.y += 0.002;
    }

    // Apply drag rotation
    groupRef.current.rotation.x += (rotation.current.x - groupRef.current.rotation.x) * 0.05;
    groupRef.current.rotation.y += (rotation.current.y - groupRef.current.rotation.y) * 0.05;
  });

  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      setIsDragging(true);
      dragStart.current = { x: e.clientX, y: e.clientY };
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging) return;

      const deltaX = e.clientX - dragStart.current.x;
      const deltaY = e.clientY - dragStart.current.y;

      rotation.current.y += deltaX * 0.01;
      rotation.current.x += deltaY * 0.01;

      dragStart.current = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = () => {
      setIsDragging(false);
    };

    const canvas = document.querySelector("canvas");
    if (canvas) {
      canvas.addEventListener("pointerdown", handlePointerDown);
      canvas.addEventListener("pointermove", handlePointerMove);
      canvas.addEventListener("pointerup", handlePointerUp);
      canvas.addEventListener("pointerleave", handlePointerUp);
    }

    return () => {
      if (canvas) {
        canvas.removeEventListener("pointerdown", handlePointerDown);
        canvas.removeEventListener("pointermove", handlePointerMove);
        canvas.removeEventListener("pointerup", handlePointerUp);
        canvas.removeEventListener("pointerleave", handlePointerUp);
      }
    };
  }, [isDragging]);

  return (
    <group
      ref={groupRef}
      onPointerEnter={() => setIsHovering(true)}
      onPointerLeave={() => setIsHovering(false)}
    >
      {/* Center point */}
      <mesh>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color="#c084fc" emissive="#c084fc" emissiveIntensity={0.3} />
      </mesh>

      {/* Skills */}
      {filteredSkills.map((skill, i) => (
        <SkillPoint key={skill.label} skill={skill} position={positions[i]} />
      ))}

      {/* Connecting lines */}
      {filteredSkills.map((_, i) => {
        if (i % 3 === 0) {
          const p1 = positions[i];
          const p2 = positions[(i + 1) % positions.length];

          const points = [p1, p2];
          const lineGeometry = new THREE.BufferGeometry().setFromPoints(points);

          return (
            <line key={`line-${i}`}>
              <bufferGeometry attach="geometry" {...(lineGeometry as any)} />
              <lineBasicMaterial color="#00d9ff" transparent opacity={0.2} />
            </line>
          );
        }
      })}
    </group>
  );
}

export function SkillSphereScene({ selectedCategory }: { selectedCategory: string }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      className="w-full h-full cursor-grab active:cursor-grabbing"
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={0.8} color="#00d9ff" />
      <pointLight position={[-10, -10, 10]} intensity={0.4} color="#c084fc" />

      <SkillSphere selectedCategory={selectedCategory} />
    </Canvas>
  );
}
