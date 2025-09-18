import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stage, useGLTF, useAnimations, Html, useFBX } from '@react-three/drei';
import { Suspense } from 'react';
import * as THREE from 'three';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

function Humanoid({ onReady }: { onReady: (root: THREE.Group, skeleton: THREE.Skeleton) => void }) {
  const [modelUrl, setModelUrl] = useState<string | null>(null);

  // Probe available model path (gltf or glb)
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const localCandidates = [
        '/models/avatar/humanoid.gltf',
        '/models/avatar/humanoid.glb',
        '/models/avatar/humanoid.fbx',
      ];

      for (const url of localCandidates) {
        try {
          const res = await fetch(url, { method: 'HEAD' });
          if (!cancelled && res.ok) {
            setModelUrl(url);
            return;
          }
        } catch (e) {
          // ignore and try next
        }
      }
      // If no local model, fall back to a known public GLB without probing (some CDNs block HEAD)
      if (!cancelled) setModelUrl('https://threejs.org/examples/models/gltf/Soldier.glb');
    })();
    return () => { cancelled = true; };
  }, []);

  if (modelUrl === null) {
    return <Html center><div style={{color:'white'}}>Loading avatar...</div></Html>;
  }
  // modelUrl is either a found local path or a public fallback by now

  return <HumanoidModel url={modelUrl} onReady={onReady} />;
}

function HumanoidModel({ url, onReady }: { url: string; onReady: (root: THREE.Group, skeleton: THREE.Skeleton) => void }) {
  const group = useRef<THREE.Group>(null);
  const isFBX = url.toLowerCase().endsWith('.fbx');
  const gltf = !isFBX ? useGLTF(url) as any : null;
  const fbx = isFBX ? useFBX(url) as any : null;
  const scene: THREE.Object3D = isFBX ? (fbx as any) : (gltf!.scene as any);
  const animations: THREE.AnimationClip[] = isFBX ? (fbx?.animations || []) : (gltf?.animations || []);
  const { mixer } = useAnimations(animations, group);

  useEffect(() => {
    if (!group.current) return;
    const root = group.current;
    let skeleton: THREE.Skeleton | null = null;
    root.traverse((obj) => {
      const sk = (obj as any).skeleton as THREE.Skeleton | undefined;
      if (!skeleton && sk) skeleton = sk;
    });
    if (skeleton) onReady(root, skeleton);
  }, [group, scene, onReady]);

  useFrame((_state, delta) => {
    if (mixer) mixer.update(delta);
  });

  return (
    <group ref={group} position={[0, -1.1, 0]}>
      <primitive object={scene} />
    </group>
  );
}

function BoneAttached({ skeleton, boneNames, children }: { skeleton: THREE.Skeleton | null; boneNames: string[]; children: any }) {
  const bone = useMemo(() => {
    if (!skeleton) return null;
    const names = boneNames.map(n => n.toLowerCase());
    return (
      skeleton.bones.find(b => names.some(n => b.name.toLowerCase().includes(n))) || null
    );
  }, [skeleton, boneNames]);
  if (!bone) return null;
  return <primitive object={bone}>{children}</primitive>;
}

function Garment({ type, skeleton }: { type: 'shirt' | 'pants' | 'dress'; skeleton: THREE.Skeleton | null }) {
  // Dress GLTF has been unreliable in some environments; render a procedural dress instead
  if (type === 'dress') {
    const DressMesh = (
      <mesh position={[0, -0.2, 0]}>
        <cylinderGeometry args={[1.6, 1.0, 3.6, 16]} />
        <meshStandardMaterial color="#9b87f5" transparent opacity={0.9} roughness={0.6} metalness={0.1} />
      </mesh>
    );

    if (!skeleton) {
      return <group position={[0, -1.2, 0]}>{DressMesh}</group>;
    }
    return (
      <BoneAttached skeleton={skeleton} boneNames={["hips","pelvis","root"]}>
        <group>{DressMesh}</group>
      </BoneAttached>
    );
  }

  const url = type === 'shirt' ? '/models/clothing/shirt.gltf' : '/models/clothing/pants.gltf';
  const { scene } = useGLTF(url);

  // Simple per-type offsets when parented to bones
  const torsoScale = new THREE.Vector3(1.03, 1.03, 1.03);
  const hipScale = new THREE.Vector3(1.05, 1.05, 1.05);

  // Fallback: if no skeleton yet (or primitive avatar shown), place garments relative to world
  if (!skeleton) {
    if (type === 'shirt') {
      return (
        <group position={[0, -0.5, 0]}>
          <primitive object={scene} scale={torsoScale} />
        </group>
      );
    }
    if (type === 'pants') {
      return (
        <group position={[0, -1.5, 0]}>
          <primitive object={scene} scale={hipScale} />
        </group>
      );
    }
    return (
      <group position={[0, -1.4, 0]}>
        <primitive object={scene} scale={new THREE.Vector3(1.1, 1.1, 1.1)} />
      </group>
    );
  }

  if (type === 'shirt') {
    return (
      <BoneAttached skeleton={skeleton} boneNames={["spine2","spine_03","spine1","spine","chest"]}>
        <group position={[0, 0.2, 0]}>
          <primitive object={scene} scale={torsoScale} />
        </group>
      </BoneAttached>
    );
  }
  if (type === 'pants') {
    return (
      <BoneAttached skeleton={skeleton} boneNames={["hips","pelvis","root"]}>
        <group position={[0, -0.1, 0]}>
          <primitive object={scene} scale={hipScale} />
        </group>
      </BoneAttached>
    );
  }
  // unreachable for dress due to early return
  return null;
}

export default function SkinnedTryOn({ garments: garmentsProp }: { garments?: Array<'shirt' | 'pants' | 'dress' | 'jacket'> }) {
  const [skeleton, setSkeleton] = useState<THREE.Skeleton | null>(null);
  const [garments, setGarments] = useState<Array<'shirt' | 'pants' | 'dress' | 'jacket'>>([]);
  const [showPrimitiveFallback, setShowPrimitiveFallback] = useState(false);

  // If a skeleton hasn't appeared shortly after mounting, show a simple built-in avatar fallback
  useEffect(() => {
    const id = setTimeout(() => {
      if (!skeleton) setShowPrimitiveFallback(true);
    }, 2500);
    return () => clearTimeout(id);
  }, [skeleton]);

  return (
    <div className="container mx-auto p-4 grid grid-cols-1 md:grid-cols-12 gap-6">
      <Card className="col-span-1 md:col-span-8 aspect-video overflow-hidden">
        <Canvas shadows camera={{ position: [0, 1.6, 3], fov: 45 }}>
          <Suspense fallback={<Html center><div style={{color:'white'}}>Loading avatar...</div></Html>}>
            <Stage environment="city" intensity={0.6} shadows>
              {!showPrimitiveFallback ? (
                <>
                  <Humanoid onReady={(_root, sk) => setSkeleton(sk)} />
                  {(garmentsProp ?? garments).map((g, i) => (
                    <Garment key={i} type={g === 'jacket' ? 'shirt' : g} skeleton={skeleton} />
                  ))}
                </>
              ) : (
                <PrimitiveAvatar />
              )}
            </Stage>
          </Suspense>
          <OrbitControls minPolarAngle={0} maxPolarAngle={Math.PI / 2} />
        </Canvas>
      </Card>

      <Card className="col-span-1 md:col-span-4 p-4">
        <h3 className="text-sm font-medium mb-3">Skinned Outfit</h3>
        <div className="flex gap-2 flex-wrap">
          <Button size="sm" onClick={() => setGarments(prev => prev.includes('shirt') ? prev : [...prev, 'shirt'])}>Add Shirt</Button>
          <Button size="sm" onClick={() => setGarments(prev => prev.includes('pants') ? prev : [...prev, 'pants'])}>Add Pants</Button>
          <Button size="sm" onClick={() => setGarments(['dress'])}>Wear Dress</Button>
          <Button size="sm" variant="outline" onClick={() => setGarments([])}>Clear</Button>
        </div>
      </Card>
    </div>
  );
}

useGLTF.preload('/models/avatar/humanoid.gltf');
useGLTF.preload('/models/avatar/humanoid.glb');
useFBX.preload('/models/avatar/humanoid.fbx');

// Very simple built-in avatar so something always renders
function PrimitiveAvatar() {
  return (
    <group position={[0, -1.1, 0]}>
      <mesh position={[0, 2.2, 0]}>
        <sphereGeometry args={[0.35, 24, 24]} />
        <meshStandardMaterial color="#f4c2a1" />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.5, 0.7, 2.4, 16]} />
        <meshStandardMaterial color="#f4c2a1" />
      </mesh>
      <mesh position={[-0.8, 1.2, 0]} rotation={[0, 0, -0.3]}>
        <capsuleGeometry args={[0.15, 1.2, 8, 16]} />
        <meshStandardMaterial color="#f4c2a1" />
      </mesh>
      <mesh position={[0.8, 1.2, 0]} rotation={[0, 0, 0.3]}>
        <capsuleGeometry args={[0.15, 1.2, 8, 16]} />
        <meshStandardMaterial color="#f4c2a1" />
      </mesh>
      <mesh position={[-0.3, -1.2, 0]}>
        <capsuleGeometry args={[0.2, 1.6, 8, 16]} />
        <meshStandardMaterial color="#f4c2a1" />
      </mesh>
      <mesh position={[0.3, -1.2, 0]}>
        <capsuleGeometry args={[0.2, 1.6, 8, 16]} />
        <meshStandardMaterial color="#f4c2a1" />
      </mesh>
    </group>
  );
}
useGLTF.preload('/models/clothing/shirt.gltf');
useGLTF.preload('/models/clothing/pants.gltf');
useGLTF.preload('/models/clothing/dress.gltf');


