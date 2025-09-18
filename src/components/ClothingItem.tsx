import React, { useRef, useEffect, Suspense } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import type { GLTF } from 'three/examples/jsm/loaders/GLTFLoader';
import { DressFitter } from '../utils/DressFitter';

function ModelError() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="red" />
    </mesh>
  );
}

type GLTFResult = GLTF & {
  nodes: { [key: string]: THREE.Mesh };
  materials: { [key: string]: THREE.Material };
};

interface ClothingItemProps {
  modelPath: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
  onLoad?: (gltf: GLTFResult) => void;
  enablePhysics?: boolean;
}

const ClothingItem: React.FC<ClothingItemProps> = ({ 
  modelPath, 
  position, 
  rotation, 
  scale, 
  onLoad,
  enablePhysics = true
}) => {
  const [loadError, setLoadError] = React.useState<string | null>(null);
  const groupRef = useRef<THREE.Group>();
  const clothMeshRef = useRef<THREE.Mesh>();
  const avatarMeshRef = useRef<THREE.Mesh>();
  
  const result = useGLTF(modelPath) as GLTFResult;
  
  useEffect(() => {
    const handleError = (error: ErrorEvent) => {
      if (error.message.includes(modelPath)) {
        console.error('Error loading model:', error);
        setLoadError(error.message);
        if (onLoad) onLoad(undefined as any);
      }
    };
    
    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, [modelPath, onLoad]);
  
  if (loadError) {
    console.warn(`Failed to load model ${modelPath}: ${loadError}`);
    return null;
  }
  
  const { scene } = result;

  useEffect(() => {
    if (scene && onLoad) {
      onLoad(result);
    }

    if (scene) {
      scene.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.castShadow = true;
          child.receiveShadow = true;
          if (child.name.toLowerCase().includes('cloth')) {
            clothMeshRef.current = child;
          } else if (!avatarMeshRef.current) {
            avatarMeshRef.current = child;
          }
        }
      });
    }
  }, [scene, onLoad, result]);

  useEffect(() => {
    if (scene && groupRef.current) {
      // Apply the dress fitting configuration
      const dressId = modelPath.includes('summer-dress') ? 'dress-1' :
                     modelPath.includes('evening-dress') ? 'dress-2' :
                     modelPath.includes('casual-dress') ? 'dress-3' : '';
      if (dressId) {
        DressFitter.fitDress(groupRef.current, dressId);
      }
    }
  }, [scene, modelPath]);

  return (
    <group
      ref={groupRef}
      position={position || [0, 0, 0]}
      rotation={rotation || [0, 0, 0]}
      scale={scale || [1, 1, 1]}
    >
      <primitive object={scene} />
    </group>
  );
};

const ClothingItemWithPreload = Object.assign(ClothingItem, {
  preload: (modelPath: string) => {
    useGLTF.preload(modelPath);
  }
});

export default ClothingItemWithPreload;