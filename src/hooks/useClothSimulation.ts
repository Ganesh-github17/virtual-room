import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ClothingPhysics } from '../utils/clothingPhysics';
import * as THREE from 'three';

interface UseClothSimulationProps {
  clothingMesh: THREE.Mesh | null;
  avatarMesh: THREE.Mesh | null;
  enabled?: boolean;
}

export const useClothSimulation = ({
  clothingMesh,
  avatarMesh,
  enabled = true
}: UseClothSimulationProps) => {
  const physicsRef = useRef<ClothingPhysics | null>(null);

  useEffect(() => {
    if (clothingMesh && avatarMesh && enabled) {
      physicsRef.current = new ClothingPhysics({
        clothingMesh,
        avatarMesh,
        gravity: 9.8,
        stiffness: 0.5
      });
    }
    
    return () => {
      if (physicsRef.current) {
        physicsRef.current.reset();
      }
    };
  }, [clothingMesh, avatarMesh, enabled]);

  useFrame((_, delta) => {
    if (physicsRef.current && enabled) {
      physicsRef.current.update(delta);
    }
  });

  return {
    reset: () => {
      if (physicsRef.current) {
        physicsRef.current.reset();
      }
    }
  };
};