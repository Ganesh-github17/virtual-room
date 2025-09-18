import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Avatar } from '../avatar/Avatar'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card } from '@/components/ui/card'

interface Measurements {
  height: number
  shoulders: number
  chest: number
  waist: number
  hips: number
}

interface Garment {
  id: string
  name: string
  type: 'casual' | 'formal' | 'traditional'
  imageUrl: string
  modelUrl: string
}

export function FittingRoom() {
  const [measurements, setMeasurements] = useState<Measurements>({
    height: 170,
    shoulders: 45,
    chest: 95,
    waist: 80,
    hips: 95,
  })

  const [selectedGarment, setSelectedGarment] = useState<Garment | null>(null)
  
  return (
    <div className="h-screen flex">
      {/* 3D View */}
      <div className="flex-1 relative">
        <Canvas className="w-full h-full" camera={{ position: [0, 1.5, 3] }}>
          <Avatar measurements={measurements} />
        </Canvas>
      </div>

      {/* Controls and Catalogs */}
      <div className="w-80 bg-background border-l">
        <Tabs defaultValue="measurements" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="measurements">Measurements</TabsTrigger>
            <TabsTrigger value="catalogs">Catalogs</TabsTrigger>
            <TabsTrigger value="try-on">Try On</TabsTrigger>
          </TabsList>

          <TabsContent value="measurements" className="p-4">
            <Card className="p-4">
              <div className="space-y-4">
                <div className="grid gap-2">
                  <label>Height (cm)</label>
                  <input
                    type="number"
                    value={measurements.height}
                    onChange={(e) =>
                      setMeasurements({
                        ...measurements,
                        height: Number(e.target.value),
                      })
                    }
                    className="w-full p-2 border rounded"
                  />
                </div>
                {/* Add other measurement inputs similarly */}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="catalogs" className="p-4">
            <Card className="p-4">
              <Tabs defaultValue="casual">
                <TabsList>
                  <TabsTrigger value="casual">Casual</TabsTrigger>
                  <TabsTrigger value="formal">Formal</TabsTrigger>
                  <TabsTrigger value="traditional">Traditional</TabsTrigger>
                </TabsList>
                {/* Add catalog content here */}
              </Tabs>
            </Card>
          </TabsContent>

          <TabsContent value="try-on" className="p-4">
            <Card className="p-4">
              {selectedGarment ? (
                <div>
                  <h3>{selectedGarment.name}</h3>
                  {/* Add try-on controls */}
                </div>
              ) : (
                <p>Select a garment from the catalog to try on</p>
              )}
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default FittingRoom