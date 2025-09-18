import { useState, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage } from '@react-three/drei';
import { MixamoCharacter } from './MixamoCharacter';
import { ClothingItem, CLOTHING_ITEMS } from './ClothingItem';
import { useAvatarStore } from '@/store/avatarStore';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export function DressUpScene() {
  const [selectedCategory, setSelectedCategory] = useState('tops');
  const characterRef = useRef();

  // Get the current outfit from the store
  const { customization } = useAvatarStore();

  return (
    <div className="grid grid-cols-12 gap-6">
      {/* 3D Viewport */}
      <div className="col-span-8 aspect-square rounded-lg overflow-hidden">
        <Canvas shadows camera={{ position: [0, 1.5, 2.5], fov: 50 }}>
          <Stage environment="city" intensity={0.5}>
            <MixamoCharacter ref={characterRef} />
            
            {/* Render selected clothing items */}
            {customization.clothing.top && (
              <ClothingItem
                url={customization.clothing.top}
                skeleton={characterRef.current}
                position={[0, 0, 0]}
              />
            )}
            {customization.clothing.bottom && (
              <ClothingItem
                url={customization.clothing.bottom}
                skeleton={characterRef.current}
                position={[0, 0, 0]}
              />
            )}
            {/* Add more clothing items as needed */}
          </Stage>
          <OrbitControls
            minPolarAngle={0}
            maxPolarAngle={Math.PI / 2}
            enableZoom={true}
            enablePan={false}
          />
        </Canvas>
      </div>

      {/* Clothing Selection Panel */}
      <div className="col-span-4">
        <Card>
          <CardHeader>
            <CardTitle>Choose Clothing</CardTitle>
            <CardDescription>
              Select items to dress your character
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="tops">Tops</TabsTrigger>
                <TabsTrigger value="bottoms">Bottoms</TabsTrigger>
                <TabsTrigger value="outerwear">Outerwear</TabsTrigger>
                <TabsTrigger value="dresses">Dresses</TabsTrigger>
              </TabsList>

              {Object.entries(CLOTHING_ITEMS).map(([category, items]) => (
                <TabsContent key={category} value={category}>
                  <div className="grid grid-cols-2 gap-4">
                    {items.map((item) => (
                      <Button
                        key={item.id}
                        variant="outline"
                        className="h-24 relative"
                        onClick={() => {
                          // Update clothing in the store
                          const updateType = category === 'dresses' 
                            ? { top: item.url, bottom: null }
                            : { [category === 'outerwear' ? 'top' : category.slice(0, -1)]: item.url };
                            
                          useAvatarStore.getState().updateCustomization({
                            clothing: {
                              ...customization.clothing,
                              ...updateType,
                            },
                          });
                        }}
                      >
                        <div className="text-center">
                          <div className="font-medium">{item.name}</div>
                        </div>
                      </Button>
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}