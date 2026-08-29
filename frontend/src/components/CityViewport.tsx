"use client";

import { Canvas, useLoader } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Suspense, useMemo } from "react";
// @ts-ignore
import { VOXLoader, VOXMesh } from "three-stdlib";

function VoxelBuilding({ position, url }: { position: [number, number, number], url: string }) {
  const chunks = useLoader(VOXLoader, url);
  
  const mesh = useMemo(() => {
    if (!chunks || chunks.length === 0) return null;
    // VOXLoader returns an array of chunks, we create a VOXMesh from the first chunk
    const voxMesh = new VOXMesh(chunks[0]);
    voxMesh.scale.setScalar(0.1);
    return voxMesh;
  }, [chunks]);

  if (!mesh) return null;

  return (
    <primitive object={mesh} position={position} />
  );
}

export default function CityViewport() {
  return (
    <div className="w-full h-full relative">
      <Canvas camera={{ position: [20, 20, 20], fov: 45 }} className="w-full h-full">
        <color attach="background" args={["#fafafa"]} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 20, 10]} intensity={1} castShadow />
        
        <Suspense fallback={null}>
          <VoxelBuilding position={[0, 0, 0]} url="/assets/SmallBuilding01.vox" />
          <VoxelBuilding position={[15, 0, 0]} url="/assets/LargeBuilding01.vox" />
          <VoxelBuilding position={[-15, 0, 10]} url="/assets/TallBuilding01.vox" />
        </Suspense>
        
        <OrbitControls makeDefault />
        <gridHelper args={[100, 100, "#ebebeb", "#ebebeb"]} />
      </Canvas>
    </div>
  );
}
