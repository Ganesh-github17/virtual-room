import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Center, Html, useGLTF } from '@react-three/drei';
import { Suspense, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RotateCcw, Camera, Zap, Shirt, Upload, User, X } from 'lucide-react';
import { toast } from 'sonner';

interface Avatar3DProps {
  measurements?: {
    height: number;
    chest: number;
    waist: number;
    hips: number;
  };
  clothingItem?: {
    type: 'shirt' | 'pants' | 'dress' | 'jacket';
    color: string;
    name: string;
  };
  clothingItems?: Array<{
    type: 'shirt' | 'pants' | 'dress' | 'jacket';
    color: string;
    name: string;
  }>
  faceTexture?: string;
}

// Procedural fallback clothing primitives (rendered if GLTF fails)
const FallbackShirt = ({ color, heightScale, measurements }: { color: string; heightScale: number; measurements?: { chest: number; waist: number } }) => {
  const torsoHeight = 1.9 * heightScale;
  const torsoWidth = (measurements?.chest ? measurements.chest / 55 : 1.8);
  const torsoDepth = 0.42;
  const sleeveLen = 1.45 * heightScale;
  const sleeveRadiusTop = 0.26;
  const sleeveRadiusBot = 0.36;
  return (
    <group>
      <mesh position={[0, 0.6 * heightScale, 0]}>
        <boxGeometry args={[torsoWidth, torsoHeight, torsoDepth]} />
        <meshStandardMaterial color={color} roughness={0.6} metalness={0.05} transparent opacity={0.95} />
      </mesh>
      <mesh position={[-(torsoWidth/2 + 0.5), 0.8 * heightScale, 0]}>
        <cylinderGeometry args={[sleeveRadiusTop, sleeveRadiusBot, sleeveLen, 12]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>
      <mesh position={[torsoWidth/2 + 0.5, 0.8 * heightScale, 0]}>
        <cylinderGeometry args={[sleeveRadiusTop, sleeveRadiusBot, sleeveLen, 12]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>
    </group>
  );
};

const FallbackPants = ({ color, heightScale, measurements }: { color: string; heightScale: number; measurements?: { waist: number; hips: number; inseam?: number } }) => {
  const beltRadiusTop = (measurements?.waist ? measurements.waist / 90 : 1.2);
  const beltRadiusBot = (measurements?.hips ? measurements.hips / 95 : 1.1);
  const legLen = (measurements?.inseam ? measurements.inseam / 25 : 3.4) * heightScale;
  const legRadius = (measurements?.hips ? measurements.hips / 220 : 0.38);
  return (
    <group>
      <mesh position={[0, -0.6 * heightScale, 0]}>
        <cylinderGeometry args={[beltRadiusTop, beltRadiusBot, 0.45, 16]} />
        <meshStandardMaterial color={color} roughness={0.8} />
      </mesh>
      <mesh position={[-0.45, -2.7 * heightScale, 0]}>
        <cylinderGeometry args={[legRadius, legRadius + 0.1, legLen, 12]} />
        <meshStandardMaterial color={color} roughness={0.8} />
      </mesh>
      <mesh position={[0.45, -2.7 * heightScale, 0]}>
        <cylinderGeometry args={[legRadius, legRadius + 0.1, legLen, 12]} />
        <meshStandardMaterial color={color} roughness={0.8} />
      </mesh>
    </group>
  );
};

const FallbackDress = ({ color, heightScale, measurements }: { color: string; heightScale: number; measurements?: { chest: number; waist: number; hips: number } }) => {
  const topRadius = (measurements?.chest ? measurements.chest / 90 : 1.1);
  const bottomRadius = (measurements?.hips ? measurements.hips / 80 : 2.2);
  const length = 4.6 * heightScale;
  return (
    <mesh position={[0, -0.8 * heightScale, 0]}>
      <cylinderGeometry args={[bottomRadius, topRadius, length, 24]} />
      <meshStandardMaterial color={color} roughness={0.6} metalness={0.1} transparent opacity={0.9} />
    </mesh>
  );
};

// Static GLTF clothing overlay (quick visual fit)
function GLBClothing({ type, avatarHeight }: { type: 'shirt' | 'pants' | 'dress' | 'jacket'; avatarHeight: number }) {
  const url = type === 'shirt'
    ? '/models/clothing/shirt.gltf'
    : type === 'pants'
      ? '/models/clothing/pants.gltf'
      : type === 'jacket'
        ? '/models/clothing/jacket.gltf'
        : '/models/clothing/dress.gltf';
  const { scene } = useGLTF(url);

  // Normalize by bounding box so it always shows in frame
  // Scale relative to current avatar body height (base body is ~3.5 units tall)
  const targetHeights: Record<string, number> = {
    shirt: avatarHeight * 0.70,
    jacket: avatarHeight * 0.72,
    pants: avatarHeight * 0.95,
    dress: avatarHeight * 1.20,
  };
  const yOffsets: Record<string, number> = {
    shirt: avatarHeight * 0.25,
    jacket: avatarHeight * 0.25,
    pants: -avatarHeight * 0.60,
    dress: -avatarHeight * 0.35,
  };

  // Clone once so we can transform safely
  const fitted = scene.clone();
  const box = new THREE.Box3().setFromObject(fitted);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  // Re-center to origin
  fitted.position.sub(center);

  // Scale to target height
  const currentHeight = size.y || 1;
  const target = targetHeights[type];
  const scaleFactor = target / currentHeight;
  fitted.scale.setScalar(scaleFactor);

  // Position relative to avatar
  const position: [number, number, number] = [0, yOffsets[type], 0];

  // Nudge materials to avoid z-fighting and ensure visibility
  fitted.traverse((obj: any) => {
    if (obj.isMesh && obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m: any) => {
        m.depthTest = true;
        m.polygonOffset = true;
        m.polygonOffsetFactor = 1;
        m.polygonOffsetUnits = 1;
      });
      obj.renderOrder = 10;
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });

  return <group position={position}><primitive object={fitted} /></group>;
}

// Preload assets to avoid flashes
useGLTF.preload('/models/clothing/shirt.gltf');
useGLTF.preload('/models/clothing/pants.gltf');
useGLTF.preload('/models/clothing/jacket.gltf');
useGLTF.preload('/models/clothing/dress.gltf');

// Enhanced Avatar Mesh with Face Texture
const AvatarMesh = ({ measurements, clothingItem, clothingItems, faceTexture }: Avatar3DProps) => {
  const bodyRef = useRef<THREE.Mesh>(null);
  const headRef = useRef<THREE.Mesh>(null);
  
  // Scale based on measurements
  const scale: [number, number, number] = measurements ? 
    [measurements.chest / 100, measurements.height / 170, measurements.waist / 80] : 
    [1, 1, 1];

  useFrame((state) => {
    // Subtle breathing animation
    if (bodyRef.current) {
      bodyRef.current.scale.y = scale[1] + Math.sin(state.clock.elapsedTime * 2) * 0.02;
    }
  });

  return (
    <group>
      <Center>
        {/* Base Avatar Body (slightly slimmer when clothing is present) */}
        <mesh ref={bodyRef} scale={[scale[0] * 0.92, scale[1], scale[2] * 0.92]} position={[0, 0, 0]}>
          <cylinderGeometry args={[0.8, 1.2, 3.5, 16]} />
          <meshStandardMaterial 
            color="#f4c2a1" 
            roughness={0.4}
            metalness={0.1}
            bumpScale={0.05}
          />
        </mesh>
        
        {/* Head with Face Texture */}
        <mesh ref={headRef} position={[0, 2.5, 0]}>
          <sphereGeometry args={[0.65, 20, 20]} />
          <meshStandardMaterial 
            color="#f4c2a1"
            roughness={0.3}
            metalness={0.1}
            map={faceTexture ? new THREE.TextureLoader().load(faceTexture) : undefined}
          />
        </mesh>

        {/* Enhanced Arms */}
        <mesh position={[-1.5, 0.5, 0]} rotation={[0, 0, -0.3]} scale={scale}>
          <capsuleGeometry args={[0.3, 2.2, 4, 8]} />
          <meshStandardMaterial color="#f4c2a1" roughness={0.4} />
        </mesh>
        <mesh position={[1.5, 0.5, 0]} rotation={[0, 0, 0.3]} scale={scale}>
          <capsuleGeometry args={[0.3, 2.2, 4, 8]} />
          <meshStandardMaterial color="#f4c2a1" roughness={0.4} />
        </mesh>

        {/* Enhanced Legs */}
        <mesh position={[-0.5, -3, 0]} scale={scale}>
          <capsuleGeometry args={[0.4, 2, 4, 8]} />
          <meshStandardMaterial color="#f4c2a1" roughness={0.4} />
        </mesh>
        <mesh position={[0.5, -3, 0]} scale={scale}>
          <capsuleGeometry args={[0.4, 2, 4, 8]} />
          <meshStandardMaterial color="#f4c2a1" roughness={0.4} />
        </mesh>

        {/* Realistic Clothing Overlay */}
        {(clothingItems && clothingItems.length > 0 ? clothingItems : (clothingItem ? [clothingItem] : [])).map((ci, idx) => (
          <group key={`${ci.type}-${idx}`}>
            {/* Try GLTF garment */}
            <GLBClothing type={ci.type} avatarHeight={3.5 * scale[1]} />
            {/* Fallback primitive so something always shows */}
            {ci.type === 'shirt' && <FallbackShirt color={ci.color} heightScale={scale[1]} measurements={measurements ? { chest: measurements.chest, waist: measurements.waist } : undefined} />}
            {ci.type === 'pants' && <FallbackPants color={ci.color} heightScale={scale[1]} measurements={measurements ? { waist: measurements.waist, hips: measurements.hips, inseam:  (measurements as any).inseam } : undefined} />}
            {ci.type === 'dress' && <FallbackDress color={ci.color} heightScale={scale[1]} measurements={measurements ? { chest: measurements.chest, waist: measurements.waist, hips: measurements.hips } : undefined} />}
            {ci.type === 'jacket' && <FallbackShirt color={ci.color} heightScale={scale[1]} measurements={measurements ? { chest: measurements.chest, waist: measurements.waist } : undefined} />}
          </group>
        ))}

        {/* Improved Ground with Reflection */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4.8, 0]} receiveShadow>
          <circleGeometry args={[8, 32]} />
          <meshStandardMaterial
            color="#1a1a2e"
            roughness={0.1}
            metalness={0.8}
            transparent
            opacity={0.8}
          />
        </mesh>
      </Center>
    </group>
  );
};

// Face Upload Component
const FaceUpload = ({ onFaceUpload }: { onFaceUpload: (faceUrl: string) => void }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = useCallback((file: File) => {
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        onFaceUpload(result);
        toast.success('Face uploaded successfully!', {
          description: 'Your avatar now has your face texture.',
        });
      };
      reader.readAsDataURL(file);
    } else {
      toast.error('Please upload an image file');
    }
  }, [onFaceUpload]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  }, [handleFileUpload]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileUpload(file);
    }
  }, [handleFileUpload]);

  return (
    <div 
      className={`border-2 border-dashed rounded-lg p-4 text-center transition-all duration-300 ${
        isDragOver 
          ? 'border-primary bg-primary/10' 
          : 'border-border/50 hover:border-primary/50'
      }`}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragOver(true);
      }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleDrop}
    >
      <User className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
      <p className="text-sm text-muted-foreground mb-3">
        Drag & drop your face photo or click to upload
      </p>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />
      <Button
        variant="outline"
        size="sm"
        onClick={() => fileInputRef.current?.click()}
        className="glass border-border/50"
      >
        <Upload className="w-4 h-4 mr-2" />
        Choose Photo
      </Button>
      <p className="text-xs text-muted-foreground mt-2">
        Best results with front-facing photos
      </p>
    </div>
  );
};

const ImprovedAvatar3D = ({ measurements, clothingItem, clothingItems }: Avatar3DProps) => {
  const [isRotating, setIsRotating] = useState(false);
  const [faceTexture, setFaceTexture] = useState<string>('');
  const [showFaceUpload, setShowFaceUpload] = useState(false);

  const handleFaceUpload = useCallback((faceUrl: string) => {
    setFaceTexture(faceUrl);
    setShowFaceUpload(false);
  }, []);

  const removeFace = useCallback(() => {
    setFaceTexture('');
    toast.info('Face texture removed');
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="glass glow-primary h-[700px] overflow-hidden">
        <div className="relative h-full">
          <Canvas
            camera={{ position: [0, 2, 10], fov: 45 }}
            shadows
            className="bg-transparent"
          >
            <Suspense fallback={<Html center><div className="text-white">Loading...</div></Html>}>
              <Environment preset="city" />
              
              {/* Enhanced Lighting */}
              <ambientLight intensity={0.4} />
              <directionalLight 
                position={[10, 10, 5]} 
                castShadow 
                intensity={1.2}
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
                shadow-camera-far={50}
                shadow-camera-left={-10}
                shadow-camera-right={10}
                shadow-camera-top={10}
                shadow-camera-bottom={-10}
              />
              <pointLight position={[-10, -10, -10]} color="#7c3aed" intensity={0.5} />
              <pointLight position={[10, 10, 10]} color="#06b6d4" intensity={0.3} />
              <spotLight
                position={[0, 10, 0]}
                angle={0.3}
                penumbra={0.5}
                intensity={0.5}
                castShadow
              />
              
              <AvatarMesh 
                measurements={measurements} 
                clothingItem={clothingItem}
                clothingItems={clothingItems}
                faceTexture={faceTexture}
              />
              
              <OrbitControls 
                enablePan={false}
                enableZoom={true}
                enableRotate={true}
                autoRotate={isRotating}
                autoRotateSpeed={1}
                minDistance={8}
                maxDistance={20}
                maxPolarAngle={Math.PI / 1.6}
                minPolarAngle={Math.PI / 6}
              />
            </Suspense>
          </Canvas>

          {/* Enhanced Control Panel */}
          <motion.div 
            className="absolute top-4 right-4 flex flex-col gap-3"
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setIsRotating(!isRotating)}
              className={`glass hover:glow-accent transition-all duration-300 ${
                isRotating ? 'bg-primary/20 text-primary' : ''
              }`}
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setShowFaceUpload(!showFaceUpload)}
              className="glass hover:glow-accent transition-all duration-300"
            >
              <User className="w-4 h-4" />
            </Button>
            <Button
              variant="secondary"
              size="sm"
              className="glass hover:glow-accent transition-all duration-300"
            >
              <Camera className="w-4 h-4" />
            </Button>
          </motion.div>

          {/* Face Upload Panel */}
          {showFaceUpload && (
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              className="absolute top-4 left-4 w-80 max-w-[calc(100%-2rem)]"
            >
              <Card className="glass glow-accent p-4">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-foreground">Add Your Face</h4>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowFaceUpload(false)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
                
                {faceTexture ? (
                  <div className="space-y-3">
                    <div className="aspect-square w-20 h-20 rounded-full overflow-hidden mx-auto border-2 border-primary">
                      <img 
                        src={faceTexture} 
                        alt="Face preview" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowFaceUpload(true)}
                        className="flex-1"
                      >
                        Change Photo
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={removeFace}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <FaceUpload onFaceUpload={handleFaceUpload} />
                )}
              </Card>
            </motion.div>
          )}

          {/* Enhanced Avatar Info */}
          <motion.div 
            className="absolute bottom-4 left-4 right-4"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="glass p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-foreground">Enhanced 3D Avatar</h3>
                  {measurements && (
                    <p className="text-sm text-muted-foreground">
                      {measurements.height}cm • Chest: {measurements.chest}cm
                      {faceTexture && ' • Face Applied'}
                    </p>
                  )}
                </div>
                <div className="flex gap-2">
                  <Badge variant="secondary" className="bg-gradient-primary">
                    <Zap className="w-3 h-3 mr-1" />
                    AI Enhanced
                  </Badge>
                  {clothingItem && (
                    <Badge variant="outline" className="border-accent text-accent">
                      <Shirt className="w-3 h-3 mr-1" />
                      {clothingItem.name}
                    </Badge>
                  )}
                  {faceTexture && (
                    <Badge variant="secondary" className="bg-gradient-accent">
                      <User className="w-3 h-3 mr-1" />
                      Personalized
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

export default ImprovedAvatar3D;