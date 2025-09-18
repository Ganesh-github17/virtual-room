import { useEffect, useState } from 'react';
import * as THREE from 'three';
import { GLTF } from 'three/examples/jsm/loaders/GLTFLoader';

interface ClothingFitParams {
  avatarModel: GLTF;
  clothingModel: GLTF;
  bodyParts: {
    [key: string]: {
      bone: string;
      offset: THREE.Vector3;
      rotation: THREE.Euler;
      scale: number;
    };
  };
}

export function useClothingFit({ avatarModel, clothingModel, bodyParts }: ClothingFitParams) {
  const [fittedClothing, setFittedClothing] = useState<THREE.Object3D | null>(null);

  useEffect(() => {
    if (!avatarModel || !clothingModel || !bodyParts) return;

    const fitClothing = () => {
      const avatar = avatarModel.scene.clone();
      const clothing = clothingModel.scene.clone();

      // Get avatar's skeleton
      let skeleton: THREE.Skeleton | null = null;
      avatar.traverse((node) => {
        if (node instanceof THREE.SkinnedMesh) {
          skeleton = node.skeleton;
        }
      });

      if (!skeleton) return null;

      // For each body part, find the corresponding bone and attach clothing
      Object.entries(bodyParts).forEach(([part, config]) => {
        const bone = skeleton!.bones.find(b => b.name === config.bone);
        if (!bone) return;

        // Find the corresponding clothing part
        const clothingPart = clothing.getObjectByName(part);
        if (!clothingPart) return;

        // Apply transformations
        clothingPart.position.copy(config.offset);
        clothingPart.rotation.copy(config.rotation);
        clothingPart.scale.setScalar(config.scale);

        // Parent to bone
        bone.add(clothingPart);
      });

      // Update transformations
      avatar.updateMatrixWorld(true);

      return clothing;
    };

    const fitted = fitClothing();
    if (fitted) {
      setFittedClothing(fitted);
    }
  }, [avatarModel, clothingModel, bodyParts]);

  return fittedClothing;
}

export interface AttachmentPoint {
  bone: string;
  position: THREE.Vector3;
  rotation: THREE.Euler;
  scale: number;
}

export const defaultAttachmentPoints: { [key: string]: AttachmentPoint } = {
  shirt: {
    bone: 'Spine2',
    position: new THREE.Vector3(0, 0, 0),
    rotation: new THREE.Euler(0, 0, 0),
    scale: 1
  },
  pants: {
    bone: 'Hips',
    position: new THREE.Vector3(0, 0, 0),
    rotation: new THREE.Euler(0, 0, 0),
    scale: 1
  },
  dress: {
    bone: 'Spine1',
    position: new THREE.Vector3(0, 0, 0),
    rotation: new THREE.Euler(0, 0, 0),
    scale: 1
  },
  jacket: {
    bone: 'Spine2',
    position: new THREE.Vector3(0, 0.1, 0),
    rotation: new THREE.Euler(0, 0, 0),
    scale: 1.1
  }
};