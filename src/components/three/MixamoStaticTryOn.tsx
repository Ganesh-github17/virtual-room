import { useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, useGLTF } from '@react-three/drei';
import { Group } from 'three';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

function MixamoAvatar() {
  const group = useRef<Group>(null);
  // Export a character from Mixamo as GLB and place it in public/models/avatar/humanoid.gltf
  const { scene } = useGLTF('/models/avatar/humanoid.gltf');
  return (
    <group ref={group} position={[0, -1.1, 0]}>
      <primitive object={scene} />
    </group>
  );
}

function GLBClothing({ url, visible }: { url: string; visible: boolean }) {
  const { scene } = useGLTF(url);
  return visible ? <primitive object={scene} /> : null;
}

export default function MixamoStaticTryOn() {
  const [selected, setSelected] = useState<'shirt' | 'jacket' | 'dress' | null>(null);

  return (
    <div className="container mx-auto p-4 grid grid-cols-1 md:grid-cols-12 gap-6">
      <Card className="col-span-1 md:col-span-8 aspect-video overflow-hidden">
        <Canvas shadows camera={{ position: [0, 1.6, 3], fov: 45 }}>
          <Stage environment="city" intensity={0.6} shadows>
            <MixamoAvatar />
            <group position={[0, -1.1, 0]}>
              <GLBClothing url="/models/clothing/shirt.gltf" visible={selected === 'shirt'} />
              <GLBClothing url="/models/clothing/jacket.gltf" visible={selected === 'jacket'} />
              <GLBClothing url="/models/clothing/dress.gltf" visible={selected === 'dress'} />
            </group>
          </Stage>
          <OrbitControls minPolarAngle={0} maxPolarAngle={Math.PI / 2} />
        </Canvas>
      </Card>

      <Card className="col-span-1 md:col-span-4 p-4">
        <h3 className="text-sm font-medium mb-3">Static Selections</h3>
        <div className="flex gap-2">
          <Button size="sm" onClick={() => setSelected('shirt')}>Shirt</Button>
          <Button size="sm" onClick={() => setSelected('jacket')}>Jacket</Button>
          <Button size="sm" onClick={() => setSelected('dress')}>Dress</Button>
        </div>
        <Separator className="my-4" />
        <div className="text-sm text-muted-foreground">
          Select one item to attach it to the avatar. Models are static for now.
        </div>
      </Card>
    </div>
  );
}

useGLTF.preload('/models/avatar/humanoid.gltf');
useGLTF.preload('/models/clothing/shirt.gltf');
useGLTF.preload('/models/clothing/jacket.gltf');
useGLTF.preload('/models/clothing/dress.gltf');



