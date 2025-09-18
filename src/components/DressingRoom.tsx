import React, { useRef, useState, useCallback, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import ClothingItem from './ClothingItem';
import styles from './DressingRoom.module.css';

interface Garment {
  id: string;
  category: string;
  name: string;
  modelPath: string;
  thumbnail: string;
}

const garmentsCatalog: Garment[] = [
  {
    id: 'dress-1',
    category: 'dress',
    name: 'Blue Summer Dress',
    modelPath: '/models/clothing/summer-dress.gltf',
    thumbnail: '/thumbnails/summer-dress.png'
  },
  {
    id: 'dress-2',
    category: 'dress',
    name: 'Red Evening Dress',
    modelPath: '/models/clothing/evening-dress.gltf',
    thumbnail: '/thumbnails/evening-dress.png'
  },
  {
    id: 'dress-3',
    category: 'dress',
    name: 'Green Casual Dress',
    modelPath: '/models/clothing/casual-dress.gltf',
    thumbnail: '/thumbnails/casual-dress.png'
  }
];

interface DressingRoomProps {
  avatarUrl: string;
}

export const DressingRoom: React.FC<DressingRoomProps> = ({ avatarUrl }) => {
  const [selectedDress, setSelectedDress] = useState<Garment | null>(null);
  const [error, setError] = useState<string | null>(null);
  const cameraRef = useRef();

  const handleGarmentSelect = useCallback((garment: Garment) => {
    setSelectedDress(garment);
  }, []);

  const handleGarmentLoad = useCallback((garment: Garment, success: boolean) => {
    if (!success) {
      setError(`Failed to load ${garment.name}`);
    }
  }, []);

  return (
    <div className={styles.dressingRoom}>
      <div className={styles.garmentsCatalog}>
        <h2>Virtual Closet</h2>
        <div className={styles.garmentsGrid}>
          {garmentsCatalog.map((garment) => (
            <div
              key={garment.id}
              className={`${styles.garmentItem} ${
                selectedDress?.id === garment.id ? styles.selected : ''
              }`}
              onClick={() => handleGarmentSelect(garment)}
            >
              <img src={garment.thumbnail} alt={garment.name} />
              <p>{garment.name}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.canvasContainer}>
        <Canvas
          camera={{ position: [0, 0, 3], fov: 50 }}
          style={{ background: '#f0f0f0' }}
          onCreated={({ gl }) => {
            gl.setClearColor('#f0f0f0');
            gl.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            
            const canvas = gl.domElement;
            canvas.addEventListener('webglcontextlost', (event) => {
              event.preventDefault();
              console.warn('WebGL context lost. Attempting to restore...');
            });
            
            canvas.addEventListener('webglcontextrestored', () => {
              console.log('WebGL context restored. Rerendering...');
              gl.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            });
          }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.7} />
          <pointLight position={[10, 10, 10]} intensity={0.5} />

          {selectedDress && (
            <Suspense fallback={null}>
              <ClothingItem
                key={selectedDress.id}
                modelPath={selectedDress.modelPath}
                position={[0, 0, 0]}
                rotation={[0, 0, 0]}
                scale={[1, 1, 1]}
                onLoad={(gltf) => handleGarmentLoad(selectedDress, true)}
              />
            </Suspense>
          )}

          <OrbitControls
            enablePan={false}
            minDistance={2}
            maxDistance={5}
          />
        </Canvas>

        {error && (
          <div className={styles.errorMessage}>
            {error}
            <button onClick={() => setError(null)} className={styles.button}>
              Dismiss
            </button>
          </div>
        )}
      </div>
    </div>
  );
};