import { useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, Stage } from '@react-three/drei';

interface AvatarCustomization {
  skinColor: string;
  gender: 'male' | 'female' | 'neutral';
  preset: number;
}

function AvatarModel({ customization }: { customization: AvatarCustomization }) {
  const group = useRef();
  // You'll need to replace this with your actual 3D model path
  // const { nodes, materials } = useGLTF('/path-to-your-avatar-model.glb');

  return (
    <group ref={group} dispose={null}>
      {/* Your 3D model meshes will go here */}
      <mesh>
        <boxGeometry args={[1, 2, 0.5]} /> {/* Placeholder geometry */}
        <meshStandardMaterial color={customization.skinColor} />
      </mesh>
    </group>
  );
}

export function Avatar3D() {
  const [customization, setCustomization] = useState<AvatarCustomization>({
    skinColor: '#E1C4AC',
    gender: 'neutral',
    preset: 0,
  });

  const presetColors = [
    '#FFDFC4', '#F0C8C9', '#DEB887', '#CD853F', 
    '#8B4513', '#A0522D', '#6B4423', '#704214'
  ];

  return (
    <div className="w-full h-[600px] relative">
      <div className="absolute right-4 top-4 z-10 bg-background/80 p-4 rounded-lg backdrop-blur">
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">Skin Color</h3>
            <div className="grid grid-cols-4 gap-2">
              {presetColors.map((color, index) => (
                <button
                  key={color}
                  className={`w-8 h-8 rounded-full transition-all ${
                    customization.skinColor === color ? 'ring-2 ring-offset-2 ring-primary' : ''
                  }`}
                  style={{ backgroundColor: color }}
                  onClick={() => setCustomization(prev => ({ ...prev, skinColor: color }))}
                />
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-2">Presets</h3>
            <div className="grid grid-cols-2 gap-2">
              {[0, 1, 2, 3].map((preset) => (
                <button
                  key={preset}
                  className={`p-2 rounded border ${
                    customization.preset === preset ? 'border-primary' : 'border-border'
                  }`}
                  onClick={() => setCustomization(prev => ({ ...prev, preset }))}
                >
                  Preset {preset + 1}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Gender Expression</h3>
            <div className="grid grid-cols-3 gap-2">
              {['male', 'neutral', 'female'].map((gender) => (
                <button
                  key={gender}
                  className={`p-2 rounded border capitalize ${
                    customization.gender === gender ? 'border-primary' : 'border-border'
                  }`}
                  onClick={() => setCustomization(prev => ({ ...prev, gender: gender as any }))}
                >
                  {gender}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Canvas shadows camera={{ position: [0, 0, 4], fov: 50 }}>
        <Stage environment="city" intensity={0.6}>
          <AvatarModel customization={customization} />
        </Stage>
        <OrbitControls
          minPolarAngle={0}
          maxPolarAngle={Math.PI / 2}
          enableZoom={true}
          enablePan={false}
        />
      </Canvas>
    </div>
  );
}