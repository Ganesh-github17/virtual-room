import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Center, Text3D, MeshReflectorMaterial } from '@react-three/drei';
import { Suspense, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { RotateCcw, Camera, Zap, Shirt } from 'lucide-react';

interface Avatar3DProps {
  measurements?: {
    height: number;
    chest: number;
    waist: number;
    hips: number;
  };
  clothingItem?: {
    type: 'shirt' | 'pants' | 'dress';
    color: string;
    name: string;
  };
}

const AvatarMesh = ({ measurements, clothingItem }: Avatar3DProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Scale based on measurements (default values if not provided)
  const scale: [number, number, number] = measurements ? 
    [measurements.chest / 100, measurements.height / 170, measurements.waist / 80] : 
    [1, 1, 1];

  return (
    <group>
      {/* Base Avatar Body */}
      <Center>
        <mesh ref={meshRef} scale={scale} position={[0, 0, 0]}>
          <cylinderGeometry args={[0.8, 1.2, 3.5, 12]} />
          <meshStandardMaterial 
            color="#e8d5c4" 
            roughness={0.3}
            metalness={0.1}
          />
        </mesh>
        
        {/* Head */}
        <mesh position={[0, 2.5, 0]}>
          <sphereGeometry args={[0.6, 16, 16]} />
          <meshStandardMaterial color="#e8d5c4" />
        </mesh>

        {/* Arms */}
        <mesh position={[-1.5, 0.5, 0]} rotation={[0, 0, -0.3]}>
          <cylinderGeometry args={[0.3, 0.4, 2.5, 8]} />
          <meshStandardMaterial color="#e8d5c4" />
        </mesh>
        <mesh position={[1.5, 0.5, 0]} rotation={[0, 0, 0.3]}>
          <cylinderGeometry args={[0.3, 0.4, 2.5, 8]} />
          <meshStandardMaterial color="#e8d5c4" />
        </mesh>

        {/* Legs */}
        <mesh position={[-0.5, -3, 0]}>
          <cylinderGeometry args={[0.4, 0.5, 2, 8]} />
          <meshStandardMaterial color="#e8d5c4" />
        </mesh>
        <mesh position={[0.5, -3, 0]}>
          <cylinderGeometry args={[0.4, 0.5, 2, 8]} />
          <meshStandardMaterial color="#e8d5c4" />
        </mesh>

        {/* Clothing Overlay */}
        {clothingItem && (
          <mesh position={[0, 0.5, 0.1]} scale={[scale[0] * 1.1, scale[1] * 1.1, scale[2] * 1.1]}>
            <cylinderGeometry args={[0.9, 1.3, 2.5, 12]} />
            <meshStandardMaterial 
              color={clothingItem.color} 
              transparent 
              opacity={0.8}
              roughness={0.4}
            />
          </mesh>
        )}

        {/* Ground Reflection */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4.5, 0]}>
          <planeGeometry args={[10, 10]} />
          <MeshReflectorMaterial
            blur={[300, 100]}
            resolution={2048}
            mixBlur={1}
            mixStrength={40}
            roughness={1}
            depthScale={1.2}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#050505"
            metalness={0.5}
            mirror={0}
          />
        </mesh>
      </Center>
    </group>
  );
};

const Avatar3D = ({ measurements, clothingItem }: Avatar3DProps) => {
  const [isRotating, setIsRotating] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="glass glow-primary h-[600px] overflow-hidden">
        <div className="relative h-full">
          <Canvas
            camera={{ position: [0, 2, 8], fov: 50 }}
            shadows
            className="bg-transparent"
          >
            <Suspense fallback={null}>
              <Environment preset="studio" />
              <ambientLight intensity={0.5} />
              <directionalLight 
                position={[10, 10, 5]} 
                castShadow 
                intensity={1}
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
              />
              <pointLight position={[-10, -10, -10]} color="#7c3aed" intensity={0.5} />
              <pointLight position={[10, 10, 10]} color="#06b6d4" intensity={0.3} />
              
              <AvatarMesh measurements={measurements} clothingItem={clothingItem} />
              
              <OrbitControls 
                enablePan={false}
                enableZoom={true}
                enableRotate={true}
                autoRotate={isRotating}
                autoRotateSpeed={2}
                minDistance={5}
                maxDistance={15}
                maxPolarAngle={Math.PI / 1.8}
                minPolarAngle={Math.PI / 4}
              />
            </Suspense>
          </Canvas>

          {/* Control Panel */}
          <motion.div 
            className="absolute top-4 right-4 flex flex-col gap-2"
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setIsRotating(!isRotating)}
              className="glass hover:glow-accent transition-all duration-300"
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
            <Button
              variant="secondary"
              size="sm"
              className="glass hover:glow-accent transition-all duration-300"
            >
              <Camera className="w-4 h-4" />
            </Button>
          </motion.div>

          {/* Avatar Info */}
          <motion.div 
            className="absolute bottom-4 left-4 right-4"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="glass p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-foreground">Your Avatar</h3>
                  {measurements && (
                    <p className="text-sm text-muted-foreground">
                      {measurements.height}cm • Chest: {measurements.chest}cm
                    </p>
                  )}
                </div>
                <div className="flex gap-2">
                  <Badge variant="secondary" className="bg-gradient-primary">
                    <Zap className="w-3 h-3 mr-1" />
                    3D Ready
                  </Badge>
                  {clothingItem && (
                    <Badge variant="outline" className="border-accent text-accent">
                      <Shirt className="w-3 h-3 mr-1" />
                      {clothingItem.name}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Card>
    </motion.div>
  );
};

export default Avatar3D;