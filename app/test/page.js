'use client';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

export default function GameScene() {
  return (
    // This acts exactly like a normal Tailwind div, but holds your 3D space
    <div className="w-full h-screen bg-zinc-900">
      <Canvas>
        {/* Lighting is required to see 3D objects */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[2, 5, 2]} intensity={1} />

        {/* A placeholder 3D object until we get your custom assets */}
        <mesh>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#10b981" />
        </mesh>

        {/* This lets you drag and rotate the camera with your mouse */}
        <OrbitControls />
      </Canvas>
    </div>
  );
}