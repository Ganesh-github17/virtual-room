import * as THREE from 'three';
import { GLTF } from 'three/examples/jsm/loaders/GLTFLoader';

interface CollisionPoint {
  position: THREE.Vector3;
  normal: THREE.Vector3;
  depth: number;
}

interface ClothingPhysicsParams {
  clothingMesh: THREE.Mesh;
  avatarMesh: THREE.Mesh;
  gravity: number;
  stiffness: number;
}

export class ClothingPhysics {
  private clothingMesh: THREE.Mesh;
  private avatarMesh: THREE.Mesh;
  private gravity: number;
  private stiffness: number;
  private vertices: THREE.Vector3[];
  private velocities: THREE.Vector3[];
  private originalPositions: THREE.Vector3[];

  constructor({ clothingMesh, avatarMesh, gravity = 9.8, stiffness = 0.5 }: ClothingPhysicsParams) {
    this.clothingMesh = clothingMesh;
    this.avatarMesh = avatarMesh;
    this.gravity = gravity;
    this.stiffness = stiffness;

    // Initialize physics state
    this.vertices = [];
    this.velocities = [];
    this.originalPositions = [];
    this.initializePhysics();
  }

  private initializePhysics() {
    const geometry = this.clothingMesh.geometry;
    const positions = geometry.attributes.position.array;

    // Store initial vertex positions and create velocity vectors
    for (let i = 0; i < positions.length; i += 3) {
      const vertex = new THREE.Vector3(
        positions[i],
        positions[i + 1],
        positions[i + 2]
      );
      this.vertices.push(vertex.clone());
      this.originalPositions.push(vertex.clone());
      this.velocities.push(new THREE.Vector3());
    }
  }

  private detectCollisions(vertex: THREE.Vector3): CollisionPoint | null {
    // Simple sphere collision detection
    const avatarBounds = new THREE.Sphere(
      this.avatarMesh.position,
      1.0 // Adjust radius as needed
    );

    const distance = vertex.distanceTo(avatarBounds.center);
    if (distance < avatarBounds.radius) {
      const normal = vertex.clone().sub(avatarBounds.center).normalize();
      return {
        position: vertex.clone(),
        normal,
        depth: avatarBounds.radius - distance
      };
    }

    return null;
  }

  public update(deltaTime: number) {
    const geometry = this.clothingMesh.geometry;
    const positions = geometry.attributes.position.array;

    // Update physics simulation
    for (let i = 0; i < this.vertices.length; i++) {
      const vertex = this.vertices[i];
      const velocity = this.velocities[i];
      const originalPos = this.originalPositions[i];

      // Apply gravity
      velocity.y -= this.gravity * deltaTime;

      // Apply spring force to maintain shape
      const displacement = vertex.clone().sub(originalPos);
      const springForce = displacement.multiplyScalar(-this.stiffness);
      velocity.add(springForce);

      // Update position
      vertex.add(velocity.multiplyScalar(deltaTime));

      // Check for collisions
      const collision = this.detectCollisions(vertex);
      if (collision) {
        // Resolve collision
        vertex.add(collision.normal.multiplyScalar(collision.depth));
        
        // Reflect velocity
        const dot = velocity.dot(collision.normal);
        velocity.sub(collision.normal.multiplyScalar(2 * dot));
        velocity.multiplyScalar(0.8); // Add some damping
      }

      // Update geometry
      const idx = i * 3;
      positions[idx] = vertex.x;
      positions[idx + 1] = vertex.y;
      positions[idx + 2] = vertex.z;
    }

    // Mark geometry for update
    geometry.attributes.position.needsUpdate = true;
    geometry.computeVertexNormals();
  }

  public reset() {
    const geometry = this.clothingMesh.geometry;
    const positions = geometry.attributes.position.array;

    // Reset vertices to original positions
    for (let i = 0; i < this.vertices.length; i++) {
      const originalPos = this.originalPositions[i];
      this.vertices[i].copy(originalPos);
      this.velocities[i].set(0, 0, 0);

      const idx = i * 3;
      positions[idx] = originalPos.x;
      positions[idx + 1] = originalPos.y;
      positions[idx + 2] = originalPos.z;
    }

    geometry.attributes.position.needsUpdate = true;
    geometry.computeVertexNormals();
  }
}