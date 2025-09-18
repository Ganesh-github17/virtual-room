import { useEffect, useRef, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { GLTF } from 'three/examples/jsm/loaders/GLTFLoader';

type GLTFResult = GLTF & {
  nodes: {
    [key: string]: THREE.Mesh;
  };
  materials: {
    [key: string]: THREE.Material;
  };
};

function Model({ url, scale = 1, position = [0, -1, 0] }) {
  const group = useRef();
  const { scene, animations } = useGLTF(url);
  const { actions } = useAnimations(animations, group);

  useEffect(() => {
    // Play idle animation by default
    if (actions.idle) {
      actions.idle.play();
    }
    
    // Clone the model to avoid sharing materials
    const clone = scene.clone(true);
    clone.traverse((node) => {
      if (node.isMesh) {
        node.material = node.material.clone();
        // Enable shadows
        node.castShadow = true;
        node.receiveShadow = true;
      }
    });
    
    if (group.current) {
      group.current.clear();
      group.current.add(clone);
    }
  }, [scene, actions]);

  return (
    <group ref={group} dispose={null} scale={scale} position={position}>
      <primitive object={scene} />
    </group>
  );
}

function Clothing({ url, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) {
  const { scene } = useGLTF(url);
  const meshRef = useRef();

  useEffect(() => {
    if (scene) {
      scene.traverse((node) => {
        if (node.isMesh) {
          node.material = node.material.clone();
          node.castShadow = true;
          node.receiveShadow = true;
        }
      });
    }
  }, [scene]);

  return (
    <primitive
      ref={meshRef}
      object={scene}
      position={position}
      rotation={rotation}
      scale={scale}
    />
  );
}

export function RealisticAvatar({
  avatarUrl = '/models/avatar/humanoid.glb',
  clothing = [],
  height = 170,
}) {
  const [isLoading, setIsLoading] = useState(true);
  
  // Calculate avatar scale based on height
  const scale = height / 170;

  return (
    <div className="w-full h-[600px] relative">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/80">
          <div className="text-lg">Loading Avatar...</div>
        </div>
      )}
      
      <Canvas
        shadows
        camera={{ position: [0, 1, 2.5], fov: 50 }}
        onCreated={() => setIsLoading(false)}
      >
        {/* Lighting setup for realistic rendering */}
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={1}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <pointLight position={[-5, 5, -5]} intensity={0.5} />

        {/* Environment and ground */}
        <mesh 
          rotation={[-Math.PI / 2, 0, 0]} 
          position={[0, -1, 0]}
          receiveShadow
        >
          <planeGeometry args={[10, 10]} />
          <shadowMaterial opacity={0.2} />
        </mesh>

        {/* Avatar model */}
        <Model url={avatarUrl} scale={scale} />

        {/* Clothing items */}
        {clothing.map((item, index) => (
          <Clothing
            key={index}
            url={item.modelUrl}
            position={item.position}
            rotation={item.rotation}
            scale={item.scale * scale}
          />
        ))}

        {/* Controls */}
        <OrbitControls
          minPolarAngle={0}
          maxPolarAngle={Math.PI / 2}
          enablePan={false}
          enableZoom={true}
          minDistance={1.5}
          maxDistance={4}
        />
      </Canvas>
    </div>
  );
}