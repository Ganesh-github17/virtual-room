import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

interface AvatarProps {
  measurements?: {
    height: number
    shoulders: number
    chest: number
    waist: number
    hips: number
  }
}

export function Avatar({ measurements }: AvatarProps) {
  const avatarRef = useRef<THREE.Group>(null)
  
  // Load the basic humanoid model
  // Note: You'll need to provide an actual avatar model
  const { nodes, materials } = useGLTF('/path-to-your-avatar-model.glb')

  useFrame((state) => {
    if (avatarRef.current) {
      // Add subtle animation/movement here if desired
      avatarRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.1
    }
  })

  // Apply measurements to scale the avatar appropriately
  const applyMeasurements = () => {
    if (measurements && avatarRef.current) {
      // Scale avatar based on measurements
      // This is a simplified example - you'll need more complex scaling logic
      const baseHeight = 1.7 // Base height in meters
      const scale = measurements.height / baseHeight
      avatarRef.current.scale.setScalar(scale)
    }
  }

  return (
    <>
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={1.5}
        maxDistance={4}
        target={[0, 1, 0]}
      />
      <group ref={avatarRef} position={[0, -1, 0]}>
        {/* Add your avatar mesh here using the loaded model */}
        <mesh>
          <boxGeometry args={[0.5, 1.8, 0.2]} /> {/* Placeholder geometry */}
          <meshStandardMaterial color="#cccccc" />
        </mesh>
      </group>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
    </>
  )
}

export default Avatar