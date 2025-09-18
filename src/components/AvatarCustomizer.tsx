import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { DefaultAvatar } from './three/DefaultAvatar';
import { CameraCapture } from './CameraCapture';
import { MeasurementForm } from './MeasurementForm';
import { CatalogBrowser } from './CatalogBrowser';
import { StyleRecommendations } from './StyleRecommendations';
import { AccessibilityOptions } from './AccessibilityOptions';
import { useAvatarStore } from '@/store/avatarStore';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const SKIN_COLORS = [
  '#FFDFC4', '#F0C8C9', '#DEB887', '#CD853F',
  '#8B4513', '#A0522D', '#6B4423', '#704214'
];

const HAIR_COLORS = [
  '#000000', '#4A4A4A', '#8B4513', '#D4AF37',
  '#B87A3D', '#F4C430', '#FFFFFF', '#708090'
];

const CLOTHING_CATEGORIES = {
  casual: [
    { id: 'c1', name: 'T-Shirt', type: 'top' },
    { id: 'c2', name: 'Jeans', type: 'bottom' },
    { id: 'c3', name: 'Sneakers', type: 'shoes' }
  ],
  formal: [
    { id: 'f1', name: 'Blazer', type: 'top' },
    { id: 'f2', name: 'Slacks', type: 'bottom' },
    { id: 'f3', name: 'Oxford Shoes', type: 'shoes' }
  ],
  traditional: [
    { id: 't1', name: 'Kurta', type: 'top' },
    { id: 't2', name: 'Dhoti', type: 'bottom' },
    { id: 't3', name: 'Mojari', type: 'shoes' }
  ]
};

export function AvatarCustomizer() {
  const { customization, updateCustomization } = useAvatarStore();
  const [activeCategory, setActiveCategory] = useState<'casual' | 'formal' | 'traditional'>('casual');

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-8">
        <div className="grid grid-cols-12 gap-6">
          {/* 3D Viewport */}
          <div className="col-span-8 aspect-square rounded-lg overflow-hidden bg-black/5">
            <Canvas shadows>
              <PerspectiveCamera makeDefault position={[0, 1.5, 4]} />
              <CharacterModel />
              <Environment preset="city" />
              <OrbitControls
                minPolarAngle={0}
                maxPolarAngle={Math.PI / 2}
                enableZoom={true}
                enablePan={false}
              />
            </Canvas>
          </div>

          {/* Customization Panel */}
          <div className="col-span-4 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Customize Avatar</CardTitle>
                <CardDescription>
                  Adjust your avatar's appearance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="features" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="features">Features</TabsTrigger>
                    <TabsTrigger value="clothing">Clothing</TabsTrigger>
                  </TabsList>

                  <TabsContent value="features" className="space-y-6">
                    {/* Skin Color */}
                    <div className="space-y-2">
                      <Label>Skin Tone</Label>
                      <div className="grid grid-cols-4 gap-2">
                        {SKIN_COLORS.map((color) => (
                          <button
                            key={color}
                            className={`w-8 h-8 rounded-full transition-all ${
                              customization.skinColor === color
                                ? 'ring-2 ring-offset-2 ring-primary'
                                : ''
                            }`}
                            style={{ backgroundColor: color }}
                            onClick={() =>
                              updateCustomization({ skinColor: color })
                            }
                          />
                        ))}
                      </div>
                    </div>

                    {/* Hair Color */}
                    <div className="space-y-2">
                      <Label>Hair Color</Label>
                      <div className="grid grid-cols-4 gap-2">
                        {HAIR_COLORS.map((color) => (
                          <button
                            key={color}
                            className={`w-8 h-8 rounded-full transition-all ${
                              customization.hairColor === color
                                ? 'ring-2 ring-offset-2 ring-primary'
                                : ''
                            }`}
                            style={{ backgroundColor: color }}
                            onClick={() =>
                              updateCustomization({ hairColor: color })
                            }
                          />
                        ))}
                      </div>
                    </div>

                    {/* Face Presets */}
                    <div className="space-y-2">
                      <Label>Face Shape</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {[1, 2, 3, 4].map((preset) => (
                          <Button
                            key={preset}
                            variant={
                              customization.facePreset === preset
                                ? 'default'
                                : 'outline'
                            }
                            onClick={() =>
                              updateCustomization({ facePreset: preset })
                            }
                          >
                            Face {preset}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="clothing" className="space-y-6">
                    {/* Clothing Categories */}
                    <div className="space-y-2">
                      <Label>Category</Label>
                      <div className="grid grid-cols-3 gap-2">
                        {(['casual', 'formal', 'traditional'] as const).map(
                          (category) => (
                            <Button
                              key={category}
                              variant={
                                activeCategory === category
                                  ? 'default'
                                  : 'outline'
                              }
                              onClick={() => setActiveCategory(category)}
                            >
                              {category.charAt(0).toUpperCase() +
                                category.slice(1)}
                            </Button>
                          )
                        )}
                      </div>
                    </div>

                    {/* Clothing Items */}
                    <div className="space-y-4">
                      {CLOTHING_CATEGORIES[activeCategory].map((item) => (
                        <Button
                          key={item.id}
                          variant="outline"
                          className="w-full justify-start"
                          onClick={() =>
                            updateCustomization({
                              clothing: {
                                ...customization.clothing,
                                [item.type]: item.id,
                              },
                            })
                          }
                        >
                          {item.name}
                        </Button>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Save Button */}
            <Button className="w-full" size="lg">
              Save Avatar
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}