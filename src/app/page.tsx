import { DressingRoom } from "@/components/DressingRoom"

export default function Home() {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Magic Closet - Virtual Try-On</h1>
      <DressingRoom 
        avatarUrl="/avatars/default-avatar.jpg" 
      />
    </div>
  )
}