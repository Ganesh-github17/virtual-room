import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { Group, Mesh, MeshStandardMaterial, Vector3, Quaternion } from 'three';
import { useAvatarStore } from '@/store/avatarStore';

const DEFAULT_POSE = {
  position: new Vector3(0, -1, 0),
  rotation: new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), 0),
};

export function DefaultAvatar() {
  const group = useRef<Group>(null);
  const { customization } = useAvatarStore();
  
  // Load the base avatar model
  const { scene, materials } = useGLTF('/models/base-avatar.glb');
  
  useEffect(() => {
    if (!group.current) return;

    // Set default pose
    group.current.position.copy(DEFAULT_POSE.position);
    group.current.quaternion.copy(DEFAULT_POSE.rotation);

    // Update materials based on customization
    scene.traverse((child) => {
      if ((child as Mesh).isMesh) {
        const mesh = child as Mesh;
        
        // Apply skin color
        if (mesh.name.includes('Skin')) {
          const material = mesh.material as MeshStandardMaterial;
          material.color.setStyle(customization.skinColor);
        }
        
        // Apply hair color
        if (mesh.name.includes('Hair')) {
          const material = mesh.material as MeshStandardMaterial;
          material.color.setStyle(customization.hairColor);
        }
      }
    });
  }, [scene, customization, materials]);

  // Add subtle animation
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <group ref={group}>
      <primitive object={scene} />
    </group>
  );
}