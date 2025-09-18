import { Object3D, Vector3, Euler } from 'three';

export interface DressConfig {
  id: string;
  name: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  color: string;
}

export const DRESS_PRESETS: Record<string, DressConfig> = {
  'dress-1': {
    id: 'dress-1',
    name: 'Blue Summer Dress',
    position: [0, -0.8, 0],
    rotation: [0, Math.PI, 0],
    scale: [0.9, 0.9, 0.9],
    color: '#1E40AF'
  },
  'dress-2': {
    id: 'dress-2',
    name: 'Red Evening Dress',
    position: [0, -1, 0],
    rotation: [0, Math.PI, 0],
    scale: [1, 1, 1],
    color: '#DC2626'
  },
  'dress-3': {
    id: 'dress-3',
    name: 'Green Casual Dress',
    position: [0, -0.9, 0],
    rotation: [0, Math.PI, 0],
    scale: [0.95, 0.95, 0.95],
    color: '#059669'
  }
};

export class DressFitter {
  private static adjustPosition(obj: Object3D, config: DressConfig) {
    obj.position.set(...config.position);
    obj.rotation.set(...config.rotation);
    obj.scale.set(...config.scale);
  }

  public static fitDress(dress: Object3D, dressId: string) {
    const config = DRESS_PRESETS[dressId];
    if (!config) return;

    this.adjustPosition(dress, config);
    
    // Apply transformations to all child meshes
    dress.traverse((child) => {
      if (child.type === 'Mesh') {
        // Ensure proper shadows
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }

  public static getDressConfig(dressId: string): DressConfig | undefined {
    return DRESS_PRESETS[dressId];
  }
}