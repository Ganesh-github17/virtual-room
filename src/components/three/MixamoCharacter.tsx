import { useEffect, useRef } from 'react';
import { useGLTF, useAnimations } from '@react-three/drei';
import { Group } from 'three';
import { useFrame } from '@react-three/fiber';

export function MixamoCharacter({ 
  modelUrl = '/models/character.glb',
  animationUrl = '/animations/idle.fbx',
  position = [0, 0, 0],
  rotation = [0, 0, 0]
}) {
  const group = useRef<Group>(null);
  const { scene, animations } = useGLTF(modelUrl);
  const { actions, mixer } = useAnimations(animations, group);

  useEffect(() => {
    // Start the idle animation by default
    if (actions && actions.idle) {
      actions.idle.reset().fadeIn(0.5).play();
    }

    return () => {
      // Cleanup animations
      if (actions) {
        Object.values(actions).forEach(action => action.stop());
      }
    };
  }, [actions]);

  useFrame((state, delta) => {
    // Update animations
    if (mixer) {
      mixer.update(delta);
    }
  });

  return (
    <group ref={group} position={position} rotation={rotation}>
      <primitive object={scene} />
    </group>
  );
}