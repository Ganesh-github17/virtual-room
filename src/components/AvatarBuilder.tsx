import { useState } from 'react';
import { AvatarScene } from './three/AvatarScene';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Slider } from './ui/slider';
import { ScrollArea } from './ui/scroll-area';

const SKIN_TONES = [
  '#FFE5D6', '#FFD5B5', '#E7B89D', '#C68863',
  '#946B4B', '#6B4423', '#4C311E', '#2C1810'
];

const HAIR_STYLES = [
  'Short', 'Medium', 'Long', 'Curly',
  'Wavy', 'Straight', 'Bun', 'Ponytail'
];

const HAIR_COLORS = [
  '#000000', '#4A4A4A', '#8B4513', '#D4AF37',
  '#B87A3D', '#F4C430', '#FFFFFF', '#708090'
];

const CLOTHING_CATEGORIES = {
  casual: [
    { id: 'c1', name: 'T-Shirt', type: 'top', thumbnailUrl: '/clothing/casual/tshirt.png' },
    { id: 'c2', name: 'Jeans', type: 'bottom', thumbnailUrl: '/clothing/casual/jeans.png' },
    { id: 'c3', name: 'Sneakers', type: 'shoes', thumbnailUrl: '/clothing/casual/sneakers.png' }
  ],
  formal: [
    { id: 'f1', name: 'Blazer', type: 'top', thumbnailUrl: '/clothing/formal/blazer.png' },
    { id: 'f2', name: 'Slacks', type: 'bottom', thumbnailUrl: '/clothing/formal/slacks.png' },
    { id: 'f3', name: 'Oxford Shoes', type: 'shoes', thumbnailUrl: '/clothing/formal/oxford.png' }
  ],
  traditional: [
    { id: 't1', name: 'Kurta', type: 'top', thumbnailUrl: '/clothing/traditional/kurta.png' },
    { id: 't2', name: 'Dhoti', type: 'bottom', thumbnailUrl: '/clothing/traditional/dhoti.png' },
    { id: 't3', name: 'Mojari', type: 'shoes', thumbnailUrl: '/clothing/traditional/mojari.png' }
  ]
};

const FACE_FEATURES = {
  eyeShapes: ['Round', 'Almond', 'Hooded', 'Monolid'],
  noseShapes: ['Straight', 'Button', 'Roman', 'Wide'],
  lipShapes: ['Full', 'Thin', 'Heart', 'Bow'],
  jawShapes: ['Round', 'Square', 'Oval', 'Heart']
};

export function AvatarBuilder() {
  const [activeTab, setActiveTab] = useState('features');
  const [clothingCategory, setClothingCategory] = useState('casual');
  
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-12 gap-6">
          {/* 3D Avatar Viewer */}
          <div className="col-span-8 bg-card rounded-xl overflow-hidden">
            <AvatarScene />
          </div>

          {/* Customization Panel */}
          <div className="col-span-4">
            <Card>
              <CardHeader>
                <CardTitle>Customize Your Avatar</CardTitle>
                <CardDescription>
                  Adjust features, clothing, and accessories
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="grid grid-cols-3 w-full">
                    <TabsTrigger value="features">Features</TabsTrigger>
                    <TabsTrigger value="clothing">Clothing</TabsTrigger>
                    <TabsTrigger value="accessories">Accessories</TabsTrigger>
                  </TabsList>

                  {/* Features Tab */}
                  <TabsContent value="features" className="space-y-6">
                    {/* Skin Tone */}
                    <div className="space-y-4">
                      <Label>Skin Tone</Label>
                      <div className="grid grid-cols-4 gap-2">
                        {SKIN_TONES.map((color) => (
                          <button
                            key={color}
                            className="w-10 h-10 rounded-full ring-offset-background transition-all hover:scale-105"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Face Features */}
                    <div className="space-y-4">
                      <Label>Face Features</Label>
                      <div className="space-y-6">
                        {Object.entries(FACE_FEATURES).map(([feature, options]) => (
                          <div key={feature} className="space-y-2">
                            <Label className="capitalize">{feature.replace('Shapes', '')}</Label>
                            <div className="grid grid-cols-2 gap-2">
                              {options.map((option) => (
                                <Button
                                  key={option}
                                  variant="outline"
                                  className="w-full"
                                >
                                  {option}
                                </Button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Hair Style & Color */}
                    <div className="space-y-4">
                      <Label>Hair Style</Label>
                      <ScrollArea className="h-32">
                        <div className="grid grid-cols-2 gap-2">
                          {HAIR_STYLES.map((style) => (
                            <Button
                              key={style}
                              variant="outline"
                              className="w-full"
                            >
                              {style}
                            </Button>
                          ))}
                        </div>
                      </ScrollArea>

                      <Label>Hair Color</Label>
                      <div className="grid grid-cols-4 gap-2">
                        {HAIR_COLORS.map((color) => (
                          <button
                            key={color}
                            className="w-10 h-10 rounded-full ring-offset-background transition-all hover:scale-105"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>
                  </TabsContent>

                  {/* Clothing Tab */}
                  <TabsContent value="clothing" className="space-y-6">
                    {/* Category Selection */}
                    <div className="space-y-4">
                      <Label>Category</Label>
                      <div className="grid grid-cols-3 gap-2">
                        {Object.keys(CLOTHING_CATEGORIES).map((category) => (
                          <Button
                            key={category}
                            variant={clothingCategory === category ? "default" : "outline"}
                            onClick={() => setClothingCategory(category)}
                            className="capitalize"
                          >
                            {category}
                          </Button>
                        ))}
                      </div>
                    </div>

                    {/* Clothing Items */}
                    <ScrollArea className="h-[400px]">
                      <div className="grid grid-cols-2 gap-4">
                        {CLOTHING_CATEGORIES[clothingCategory].map((item) => (
                          <Card key={item.id}>
                            <CardContent className="p-2">
                              <div className="aspect-square rounded-lg bg-muted mb-2">
                                {/* Add image here when available */}
                              </div>
                              <p className="text-sm font-medium">{item.name}</p>
                              <p className="text-xs text-muted-foreground capitalize">{item.type}</p>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </ScrollArea>
                  </TabsContent>

                  {/* Accessories Tab */}
                  <TabsContent value="accessories" className="space-y-6">
                    <div className="space-y-4">
                      {['Glasses', 'Necklace', 'Earrings', 'Watch'].map((accessory) => (
                        <div key={accessory} className="space-y-2">
                          <Label>{accessory}</Label>
                          <div className="grid grid-cols-2 gap-2">
                            <Button variant="outline">None</Button>
                            <Button variant="outline">Style 1</Button>
                            <Button variant="outline">Style 2</Button>
                            <Button variant="outline">Style 3</Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="mt-4 space-x-2">
              <Button variant="outline" className="w-1/2">Reset</Button>
              <Button className="w-1/2">Save Avatar</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}