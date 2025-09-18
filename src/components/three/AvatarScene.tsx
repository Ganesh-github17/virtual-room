import { Canvas } from '@react-three/fiber';
import { 
  OrbitControls, 
  Environment, 
  ContactShadows,
  AccumulativeShadows,
  Stage
} from '@react-three/drei';
import { BasicCharacter } from './BasicCharacter';

export function AvatarScene() {
  return (
    <div className="h-[600px] w-full">
      <Canvas
        shadows
        camera={{ position: [0, 1.5, 4], fov: 50 }}
        className="w-full h-full"
      >
        <Stage
          intensity={0.5}
          environment="city"
          shadows={{ type: 'accumulative', colorBlend: 2, opacity: 1 }}
          adjustCamera={false}
        >
          <BasicCharacter />
        </Stage>
        
        <OrbitControls
          makeDefault
          minPolarAngle={0}
          maxPolarAngle={Math.PI / 2}
          enableZoom={true}
          enablePan={false}
          minDistance={2}
          maxDistance={6}
        />

        <ContactShadows
          opacity={0.4}
          scale={10}
          blur={1}
          far={10}
          resolution={256}
          color="#000000"
        />

        <AccumulativeShadows
          temporal
          frames={100}
          color="#000000"
          colorBlend={0.5}
          opacity={0.5}
          scale={10}
          alphaTest={0.85}
        >
        </AccumulativeShadows>
      </Canvas>
    </div>
  );
}