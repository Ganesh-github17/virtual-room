import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, useFBX } from '@react-three/drei';
import { useAvatarStore } from '@/store/avatarStore';
import { Group, SkinnedMesh, Material, MeshStandardMaterial } from 'three';

interface CharacterModelProps {
  position?: [number, number, number];
}

export function CharacterModel({ position = [0, 0, 0] }: CharacterModelProps) {
  const { customization } = useAvatarStore();
  const group = useRef<Group>(null);
  const meshRefs = useRef<{ [key: string]: SkinnedMesh }>({});
  const materialsRef = useRef<{ [key: string]: Material }>({});

  // Load base character model
  const { scene, materials } = useGLTF('/models/base-character.glb');
  
  // Load animations
  const { animations: idleAnimation } = useFBX('/animations/idle.fbx');
  
  useEffect(() => {
    if (!group.current) return;

    // Store references to meshes and materials
    group.current.traverse((child) => {
      if ((child as SkinnedMesh).isMesh) {
        const mesh = child as SkinnedMesh;
        meshRefs.current[mesh.name] = mesh;
        if (mesh.material) {
          materialsRef.current[mesh.name] = mesh.material;
        }
      }
    });

    // Apply skin color
    if (meshRefs.current.Body) {
      const material = meshRefs.current.Body.material as MeshStandardMaterial;
      material.color.setStyle(customization.skinColor);
    }

    // Apply hair style and color
    if (meshRefs.current.Hair) {
      const material = meshRefs.current.Hair.material as MeshStandardMaterial;
      material.color.setStyle(customization.hairColor);
      // Toggle hair meshes based on selected style
      Object.keys(meshRefs.current)
        .filter(key => key.startsWith('Hair'))
        .forEach(key => {
          meshRefs.current[key].visible = key.includes(customization.hairStyle.toString());
        });
    }

    // Apply clothing
    if (customization.clothing.top && meshRefs.current.Torso) {
      // Load and apply clothing texture
      // This would integrate with VITON-HD/ClothFlow for realistic draping
    }

  }, [customization, scene, materials]);

  useFrame((state, delta) => {
    if (group.current) {
      // Apply idle animation
      // Update clothing physics
    }
  });

  return (
    <group ref={group} position={position} dispose={null}>
      <primitive object={scene} />
    </group>
  );
}