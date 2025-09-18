import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  User, 
  Shirt, 
  Camera, 
  Heart, 
  ShoppingBag, 
  Sparkles, 
  TrendingUp,
  Settings,
  Share2,
  Download
} from 'lucide-react';

import Avatar3D from './ImprovedAvatar3D';
import MeasurementForm from './MeasurementForm';
import ClothingCatalog from './ClothingCatalog';
import VirtualTryOnInterface from './VirtualTryOnInterface';

interface MeasurementData {
  height: number;
  weight: number;
  chest: number;
  waist: number;
  hips: number;
  inseam: number;
  shoulderWidth: number;
  armLength: number;
  gender: 'male' | 'female' | 'other';
  preferredFit: 'slim' | 'regular' | 'loose';
}

interface ClothingItem {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: 'shirts' | 'pants' | 'dresses' | 'jackets' | 'accessories';
  colors: string[];
  sizes: string[];
  rating: number;
  isNew?: boolean;
  isTrending?: boolean;
  sustainabilityScore?: number;
}

const FittingRoomDashboard = () => {
  const [measurements, setMeasurements] = useState<MeasurementData | null>(null);
  const [currentOutfit, setCurrentOutfit] = useState<{
    items: Array<{
      id: string;
      name: string;
      type: string;
      color: string;
    }>;
  }>({ items: [] });
  const [wishlist, setWishlist] = useState<ClothingItem[]>([]);
  const [activeTab, setActiveTab] = useState('avatar');

  const handleMeasurementsUpdate = useCallback((newMeasurements: MeasurementData) => {
    setMeasurements(newMeasurements);
    setActiveTab('avatar');
  }, []);

  const handleTryOn = useCallback((item: ClothingItem) => {
    const outfitItem = {
      id: item.id,
      name: item.name,
      type: item.category,
      color: item.colors[0] || '#3B82F6',
    };

    setCurrentOutfit(prev => ({
      items: [...prev.items.filter(existing => existing.type !== item.category), outfitItem]
    }));

    setActiveTab('avatar');
  }, []);

  const handleAddToWishlist = useCallback((item: ClothingItem) => {
    setWishlist(prev => {
      if (prev.find(existing => existing.id === item.id)) {
        return prev.filter(existing => existing.id !== item.id);
      }
      return [...prev, item];
    });
  }, []);

  const currentClothingItem = currentOutfit.items.length > 0 ? {
    type: currentOutfit.items[0].type as 'shirt' | 'pants' | 'dress',
    color: currentOutfit.items[0].color,
    name: currentOutfit.items[0].name,
  } : undefined;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <motion.header 
        className="glass border-b border-border/50 sticky top-0 z-50"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-holographic bg-clip-text text-transparent">
                  Virtual Fitting Room
                </h1>
                <p className="text-sm text-muted-foreground">AI-powered fashion experience</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Status Indicators */}
              <div className="flex items-center gap-2">
                {measurements && (
                  <Badge variant="secondary" className="bg-gradient-primary">
                    <User className="w-3 h-3 mr-1" />
                    Avatar Ready
                  </Badge>
                )}
                {currentOutfit.items.length > 0 && (
                  <Badge variant="secondary" className="bg-gradient-accent">
                    <Shirt className="w-3 h-3 mr-1" />
                    {currentOutfit.items.length} Item{currentOutfit.items.length > 1 ? 's' : ''}
                  </Badge>
                )}
                {wishlist.length > 0 && (
                  <Badge variant="outline" className="border-pink-500 text-pink-400">
                    <Heart className="w-3 h-3 mr-1" />
                    {wishlist.length}
                  </Badge>
                )}
              </div>

              <Separator orientation="vertical" className="h-8" />

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" className="hover:bg-accent/20">
                  <Share2 className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="hover:bg-accent/20">
                  <Download className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="hover:bg-accent/20">
                  <Settings className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          {/* Navigation Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <TabsList className="glass w-full max-w-2xl mx-auto mb-8">
              <TabsTrigger 
                value="measurements" 
                className="flex-1 data-[state=active]:bg-gradient-primary data-[state=active]:text-primary-foreground"
              >
                <User className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Measurements</span>
              </TabsTrigger>
              <TabsTrigger 
                value="avatar" 
                className="flex-1 data-[state=active]:bg-gradient-primary data-[state=active]:text-primary-foreground"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">3D Avatar</span>
              </TabsTrigger>
              <TabsTrigger 
                value="catalog" 
                className="flex-1 data-[state=active]:bg-gradient-primary data-[state=active]:text-primary-foreground"
              >
                <Shirt className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Catalog</span>
              </TabsTrigger>
              <TabsTrigger 
                value="tryOn" 
                className="flex-1 data-[state=active]:bg-gradient-primary data-[state=active]:text-primary-foreground"
              >
                <Camera className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Try-On</span>
              </TabsTrigger>
              <TabsTrigger 
                value="wishlist" 
                className="flex-1 data-[state=active]:bg-gradient-primary data-[state=active]:text-primary-foreground"
              >
                <Heart className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Wishlist</span>
              </TabsTrigger>
            </TabsList>
          </motion.div>

          {/* Tab Contents */}
          <TabsContent value="measurements" className="mt-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <MeasurementForm 
                onMeasurementsUpdate={handleMeasurementsUpdate}
                initialData={measurements || undefined}
              />
              <div className="space-y-6">
                {/* Preview Card */}
                <Card className="glass">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-primary" />
                      Size Predictions
                    </CardTitle>
                    <CardDescription>
                      AI-powered size recommendations based on your measurements
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 rounded-lg bg-secondary/50">
                        <p className="text-sm text-muted-foreground">Recommended Size</p>
                        <p className="text-2xl font-bold text-foreground">M</p>
                      </div>
                      <div className="text-center p-4 rounded-lg bg-secondary/50">
                        <p className="text-sm text-muted-foreground">Fit Confidence</p>
                        <p className="text-2xl font-bold text-primary">94%</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Shirts</span>
                        <Badge variant="secondary">M</Badge>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Pants</span>
                        <Badge variant="secondary">32</Badge>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Jackets</span>
                        <Badge variant="secondary">M</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="avatar" className="mt-0">
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              <div className="xl:col-span-2">
                <Avatar3D 
                  measurements={measurements ? {
                    height: measurements.height,
                    chest: measurements.chest,
                    waist: measurements.waist,
                    hips: measurements.hips,
                  } : undefined}
                  clothingItem={currentClothingItem}
                />
              </div>
              <div className="space-y-6">
                {/* Current Outfit */}
                <Card className="glass">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ShoppingBag className="w-5 h-5 text-primary" />
                      Current Outfit
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {currentOutfit.items.length > 0 ? (
                      <div className="space-y-3">
                        {currentOutfit.items.map((item, index) => (
                          <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                            <div 
                              className="w-8 h-8 rounded-full border border-border"
                              style={{ backgroundColor: item.color }}
                            />
                            <div className="flex-1">
                              <p className="font-medium text-foreground">{item.name}</p>
                              <p className="text-sm text-muted-foreground capitalize">{item.type}</p>
                            </div>
                          </div>
                        ))}
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="w-full mt-4"
                          onClick={() => setCurrentOutfit({ items: [] })}
                        >
                          Clear Outfit
                        </Button>
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <Shirt className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
                        <p className="text-muted-foreground">No items selected</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Browse the catalog to add items
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Quick Stats */}
                <Card className="glass">
                  <CardHeader>
                    <CardTitle className="text-lg">Quick Stats</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Items Tried</span>
                      <span className="font-medium">23</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Saved Outfits</span>
                      <span className="font-medium">7</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Wishlist Items</span>
                      <span className="font-medium">{wishlist.length}</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="catalog" className="mt-0">
            <ClothingCatalog onTryOn={handleTryOn} onAddToWishlist={handleAddToWishlist} />
          </TabsContent>

          <TabsContent value="tryOn" className="mt-0">
            <VirtualTryOnInterface currentOutfit={currentOutfit} />
          </TabsContent>

          <TabsContent value="wishlist" className="mt-0">
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-foreground mb-2">Your Wishlist</h2>
                <p className="text-muted-foreground">Items you've saved for later</p>
              </div>
              
              {wishlist.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {wishlist.map(item => (
                    <Card key={item.id} className="glass hover:glow-accent transition-all duration-300">
                      <CardContent className="p-4">
                        <div className="aspect-[3/4] mb-4 rounded-lg overflow-hidden">
                          <img 
                            src={item.image} 
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="space-y-2">
                          <p className="font-medium text-foreground">{item.name}</p>
                          <p className="text-sm text-muted-foreground">{item.brand}</p>
                          <p className="font-bold text-foreground">${item.price}</p>
                          <div className="flex gap-2">
                            <Button 
                              size="sm" 
                              className="flex-1 bg-gradient-primary hover:opacity-90"
                              onClick={() => handleTryOn(item)}
                            >
                              Try On
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleAddToWishlist(item)}
                            >
                              <Heart className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="glass">
                  <CardContent className="p-12 text-center">
                    <Heart className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-xl font-semibold text-foreground mb-2">No items in wishlist</h3>
                    <p className="text-muted-foreground mb-6">
                      Browse the catalog and save items you love
                    </p>
                    <Button 
                      onClick={() => setActiveTab('catalog')}
                      className="bg-gradient-primary hover:opacity-90"
                    >
                      Browse Catalog
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default FittingRoomDashboard;