import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

export function BasicCharacter() {
  const meshRef = useRef();

  // Create basic geometry for character
  const geometry = new THREE.Group();

  // Create body parts
  const bodyGeometry = new THREE.CapsuleGeometry(0.5, 1, 4, 8);
  const headGeometry = new THREE.SphereGeometry(0.25, 32, 32);
  const armGeometry = new THREE.CapsuleGeometry(0.1, 0.5, 4, 8);
  const legGeometry = new THREE.CapsuleGeometry(0.15, 0.7, 4, 8);

  // Create materials with skin tone
  const skinMaterial = new THREE.MeshStandardMaterial({
    color: '#FFD5B5',
    roughness: 0.5,
    metalness: 0.1,
  });

  // Create meshes
  const body = new THREE.Mesh(bodyGeometry, skinMaterial);
  const head = new THREE.Mesh(headGeometry, skinMaterial);
  const leftArm = new THREE.Mesh(armGeometry, skinMaterial);
  const rightArm = new THREE.Mesh(armGeometry, skinMaterial);
  const leftLeg = new THREE.Mesh(legGeometry, skinMaterial);
  const rightLeg = new THREE.Mesh(legGeometry, skinMaterial);

  // Position body parts
  head.position.y = 1.1;
  body.position.y = 0.5;
  
  leftArm.position.set(-0.7, 0.7, 0);
  rightArm.position.set(0.7, 0.7, 0);
  leftArm.rotation.z = Math.PI / 6;
  rightArm.rotation.z = -Math.PI / 6;
  
  leftLeg.position.set(-0.3, -0.2, 0);
  rightLeg.position.set(0.3, -0.2, 0);

  // Add all parts to the group
  geometry.add(body);
  geometry.add(head);
  geometry.add(leftArm);
  geometry.add(rightArm);
  geometry.add(leftLeg);
  geometry.add(rightLeg);

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Add subtle idle animation
      meshRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <primitive 
      ref={meshRef}
      object={geometry}
      position={[0, 0, 0]}
    />
  );
}