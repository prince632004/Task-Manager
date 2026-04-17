import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial, Stars } from '@react-three/drei';

function AnimatedShapes() {
  const group = useRef();

  useFrame((state) => {
    if(group.current) {
        group.current.rotation.x = state.clock.getElapsedTime() * 0.1;
        group.current.rotation.y = state.clock.getElapsedTime() * 0.15;
    }
  });

  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <Sphere args={[1, 64, 64]} position={[-3, 1, -2]} scale={1.5}>
          <MeshDistortMaterial
            color="#8a2be2"
            attach="material"
            distort={0.4}
            speed={2}
            roughness={0}
          />
        </Sphere>
      </Float>

      <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5}>
        <Sphere args={[1, 64, 64]} position={[3, -1, -5]} scale={1.2}>
          <MeshDistortMaterial
            color="#ff007f"
            attach="material"
            distort={0.5}
            speed={1.5}
            roughness={0.2}
          />
        </Sphere>
      </Float>
    </group>
  );
}

const ThreeBackground = () => {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <AnimatedShapes />
    </Canvas>
  );
};

export default ThreeBackground;
