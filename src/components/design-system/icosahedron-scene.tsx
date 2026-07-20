"use client";

import * as React from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

function RotatingIcosahedron() {
  const meshRef = React.useRef<THREE.Mesh>(null);
  const wireRef = React.useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  useFrame(() => {
    const mesh = meshRef.current;
    const wire = wireRef.current;
    if (!mesh || !wire) return;
    mesh.rotation.y += 0.006 + pointer.x * 0.002;
    mesh.rotation.x += 0.002 + pointer.y * 0.002;
    wire.rotation.copy(mesh.rotation);
  });

  return (
    <>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.8, 1]} />
        <meshStandardMaterial color="#5c22e8" metalness={0.3} roughness={0.25} flatShading />
      </mesh>
      <mesh ref={wireRef} scale={1.01}>
        <icosahedronGeometry args={[1.8, 1]} />
        <meshBasicMaterial color="#a78bfa" wireframe transparent opacity={0.5} />
      </mesh>
    </>
  );
}

/**
 * Rotating icosahedron accent object, WebGL via @react-three/fiber.
 * Continuous rotation with a subtle mouse-parallax offset.
 */
export function IcosahedronScene({ className }: { className?: string }) {
  return (
    <div className={className}>
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.5} />
        <pointLight color="#a78bfa" position={[4, 3, 5]} intensity={2} distance={20} />
        <pointLight color="#5c22e8" position={[-4, -2, -3]} intensity={1.5} distance={20} />
        <RotatingIcosahedron />
      </Canvas>
    </div>
  );
}
