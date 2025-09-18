import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Filter, Heart, ShoppingCart, Sparkles, Eye, Shirt, Star } from 'lucide-react';
import { toast } from 'sonner';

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

interface ClothingCatalogProps {
  onTryOn: (item: ClothingItem) => void;
  onAddToWishlist: (item: ClothingItem) => void;
}

const mockClothingItems: ClothingItem[] = [
  {
    id: '1',
    name: 'Urban Flex Shirt',
    brand: 'TechWear',
    price: 89,
    originalPrice: 120,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
    category: 'shirts',
    colors: ['#3B82F6', '#EF4444', '#10B981'],
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 4.8,
    isNew: true,
    sustainabilityScore: 85,
  },
  {
    id: '2',
    name: 'Quantum Denim',
    brand: 'FutureFit',
    price: 159,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400',
    category: 'pants',
    colors: ['#1E40AF', '#374151'],
    sizes: ['28', '30', '32', '34', '36'],
    rating: 4.6,
    isTrending: true,
    sustainabilityScore: 72,
  },
  {
    id: '3',
    name: 'Holographic Evening Dress',
    brand: 'NeoLux',
    price: 299,
    originalPrice: 399,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400',
    category: 'dresses',
    colors: ['#8B5CF6', '#EC4899', '#06B6D4'],
    sizes: ['XS', 'S', 'M', 'L'],
    rating: 4.9,
    isNew: true,
    sustainabilityScore: 90,
  },
  {
    id: '4',
    name: 'Cyber Jacket Pro',
    brand: 'TechWear',
    price: 249,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400',
    category: 'jackets',
    colors: ['#000000', '#374151', '#7C3AED'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    rating: 4.7,
    isTrending: true,
    sustainabilityScore: 78,
  },
];

const ClothingCatalog = ({ onTryOn, onAddToWishlist }: ClothingCatalogProps) => {
  const [items] = useState<ClothingItem[]>(mockClothingItems);
  const [filteredItems, setFilteredItems] = useState<ClothingItem[]>(mockClothingItems);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('newest');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');

  const categories = [
    { value: 'all', label: 'All Items', icon: '🛍️' },
    { value: 'shirts', label: 'Shirts', icon: '👕' },
    { value: 'pants', label: 'Pants', icon: '👖' },
    { value: 'dresses', label: 'Dresses', icon: '👗' },
    { value: 'jackets', label: 'Jackets', icon: '🧥' },
    { value: 'accessories', label: 'Accessories', icon: '👜' },
  ];

  const brands = ['all', ...Array.from(new Set(items.map(item => item.brand)))];

  const handleTryOn = (item: ClothingItem) => {
    onTryOn(item);
    toast.success(`Trying on ${item.name}`, {
      description: 'Check your 3D avatar to see how it looks!',
      icon: <Shirt className="w-4 h-4" />,
    });
  };

  const handleAddToWishlist = (item: ClothingItem) => {
    onAddToWishlist(item);
    toast.success(`Added to wishlist`, {
      description: `${item.name} has been saved to your wishlist.`,
      icon: <Heart className="w-4 h-4" />,
    });
  };

  const ClothingCard = ({ item }: { item: ClothingItem }) => (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="glass hover:glow-accent transition-all duration-300 overflow-hidden group">
        <CardHeader className="p-0 relative">
          <div className="aspect-[3/4] overflow-hidden">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-2">
              {item.isNew && (
                <Badge className="bg-gradient-primary text-primary-foreground">
                  <Sparkles className="w-3 h-3 mr-1" />
                  New
                </Badge>
              )}
              {item.isTrending && (
                <Badge className="bg-gradient-accent text-accent-foreground">
                  <Star className="w-3 h-3 mr-1" />
                  Trending
                </Badge>
              )}
            </div>

            {/* Sustainability Score */}
            {item.sustainabilityScore && (
              <div className="absolute top-3 right-3">
                <Badge 
                  variant="secondary" 
                  className={`glass ${item.sustainabilityScore > 80 ? 'border-green-500 text-green-400' : 'border-yellow-500 text-yellow-400'}`}
                >
                  🌿 {item.sustainabilityScore}
                </Badge>
              </div>
            )}

            {/* Hover Actions */}
            <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Button
                size="sm"
                onClick={() => handleTryOn(item)}
                className="bg-gradient-primary hover:opacity-90 transition-opacity"
              >
                <Eye className="w-4 h-4 mr-1" />
                Try On
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => handleAddToWishlist(item)}
                className="glass hover:glow-accent"
              >
                <Heart className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-4">
          <div className="space-y-3">
            {/* Brand & Name */}
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">{item.brand}</p>
              <h3 className="font-semibold text-foreground truncate">{item.name}</h3>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex items-center">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-medium ml-1">{item.rating}</span>
              </div>
              <span className="text-xs text-muted-foreground">({Math.floor(Math.random() * 100 + 20)} reviews)</span>
            </div>

            {/* Colors */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Colors:</span>
              <div className="flex gap-1">
                {item.colors.slice(0, 3).map((color, index) => (
                  <div
                    key={index}
                    className="w-4 h-4 rounded-full border border-border/50"
                    style={{ backgroundColor: color }}
                  />
                ))}
                {item.colors.length > 3 && (
                  <span className="text-xs text-muted-foreground">+{item.colors.length - 3}</span>
                )}
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-foreground">${item.price}</span>
                {item.originalPrice && (
                  <span className="text-sm text-muted-foreground line-through">${item.originalPrice}</span>
                )}
              </div>
              <Button size="sm" variant="ghost" className="hover:bg-accent/20">
                <ShoppingCart className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold bg-gradient-holographic bg-clip-text text-transparent">
          Virtual Catalog
        </h2>
        <p className="text-muted-foreground">Discover and try on the latest fashion with AI</p>
      </div>

      {/* Filters */}
      <Card className="glass">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search for items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 glass border-border/50"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-2">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-[140px] glass border-border/50">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="glass">
                  {categories.map(category => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.icon} {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                <SelectTrigger className="w-[120px] glass border-border/50">
                  <SelectValue placeholder="Brand" />
                </SelectTrigger>
                <SelectContent className="glass">
                  {brands.map(brand => (
                    <SelectItem key={brand} value={brand}>
                      {brand === 'all' ? 'All Brands' : brand}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[120px] glass border-border/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="glass">
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="price-low">Price: Low</SelectItem>
                  <SelectItem value="price-high">Price: High</SelectItem>
                  <SelectItem value="rating">Rating</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Category Tabs */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
        <TabsList className="glass w-full">
          {categories.map(category => (
            <TabsTrigger 
              key={category.value} 
              value={category.value}
              className="flex-1 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <span className="mr-2">{category.icon}</span>
              <span className="hidden sm:inline">{category.label}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={selectedCategory} className="mt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredItems.map(item => (
                  <ClothingCard key={item.id} item={item} />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </TabsContent>
      </Tabs>

      {/* Stats */}
      <Card className="glass">
        <CardContent className="p-4">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Showing {filteredItems.length} items</span>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="bg-gradient-primary">
                <Sparkles className="w-3 h-3 mr-1" />
                AI Recommended
              </Badge>
              <span>🌿 Eco-friendly options available</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ClothingCatalog;