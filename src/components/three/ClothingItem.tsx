import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useFBX } from '@react-three/drei';
import * as THREE from 'three';
import { Mesh, Material } from 'three';

interface ClothingProps {
  type: 'top' | 'bottom' | 'shoes';
  modelId: string;
  color?: string;
  texture?: string;
}

export function ClothingItem({ type, modelId, color, texture }: ClothingProps) {
  const meshRef = useRef<Mesh>(null);
  const materialRef = useRef<Material>(null);

  // Load the clothing model
  const { scene } = useFBX(`/models/clothing/${type}/${modelId}.fbx`);

  useEffect(() => {
    if (!meshRef.current) return;

    // Apply material and texture
    const textureLoader = new THREE.TextureLoader();
    const clothMaterial = new THREE.MeshStandardMaterial({
      color: color || '#ffffff',
      roughness: 0.5,
      metalness: 0.1,
    });

    if (texture) {
      textureLoader.load(`/textures/${texture}`, (loadedTexture) => {
        loadedTexture.wrapS = THREE.RepeatWrapping;
        loadedTexture.wrapT = THREE.RepeatWrapping;
        clothMaterial.map = loadedTexture;
        clothMaterial.needsUpdate = true;
      });
    }

    // Apply cloth physics parameters
    // This is where you would integrate VITON-HD / ClothFlow
    // for realistic garment draping and fitting

    materialRef.current = clothMaterial;
    meshRef.current.material = clothMaterial;

  }, [color, texture, modelId]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // Update cloth physics simulation
    // This would be handled by the ML model in production
    // For now, we'll just add some basic movement
    meshRef.current.position.y += Math.sin(state.clock.elapsedTime) * 0.0001;
  });

  return (
    <primitive
      ref={meshRef}
      object={scene}
      dispose={null}
    />
  );
}