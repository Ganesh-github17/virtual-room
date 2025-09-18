import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMeasurementsStore } from '@/store/measurementsStore';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Heart, Share2, ShoppingCart } from 'lucide-react';

interface CatalogItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  style: string;
  occasion: string;
  image: string;
}

interface FilterOptions {
  category: string;
  style: string;
  occasion: string;
  priceRange: [number, number];
  searchQuery: string;
}

const INITIAL_FILTERS: FilterOptions = {
  category: 'all',
  style: 'all',
  occasion: 'all',
  priceRange: [0, 1000],
  searchQuery: '',
};

export function CatalogBrowser() {
  const { t } = useTranslation();
  const { wishlist, favorites, addToWishlist, toggleFavorite } = useMeasurementsStore();
  const [filters, setFilters] = useState<FilterOptions>(INITIAL_FILTERS);
  const [items, setItems] = useState<CatalogItem[]>([]); // This would be populated from your API

  const handleFilterChange = (key: keyof FilterOptions, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>{t('catalog.filters')}</CardTitle>
          <CardDescription>{t('catalog.filtersDescription')}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {/* Search */}
            <div className="col-span-2">
              <Label>{t('catalog.search')}</Label>
              <Input
                placeholder={t('catalog.searchPlaceholder')}
                value={filters.searchQuery}
                onChange={(e) => handleFilterChange('searchQuery', e.target.value)}
              />
            </div>

            {/* Category Filter */}
            <div>
              <Label>{t('catalog.category')}</Label>
              <Select
                value={filters.category}
                onValueChange={(value) => handleFilterChange('category', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder={t('catalog.selectCategory')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t('catalog.allCategories')}</SelectItem>
                  <SelectItem value="tops">{t('catalog.tops')}</SelectItem>
                  <SelectItem value="bottoms">{t('catalog.bottoms')}</SelectItem>
                  <SelectItem value="dresses">{t('catalog.dresses')}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Style Filter */}
            <div>
              <Label>{t('catalog.style')}</Label>
              <Select
                value={filters.style}
                onValueChange={(value) => handleFilterChange('style', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder={t('catalog.selectStyle')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t('catalog.allStyles')}</SelectItem>
                  <SelectItem value="casual">{t('catalog.casual')}</SelectItem>
                  <SelectItem value="formal">{t('catalog.formal')}</SelectItem>
                  <SelectItem value="traditional">{t('catalog.traditional')}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Price Range */}
            <div className="col-span-2">
              <Label>{t('catalog.priceRange')}</Label>
              <div className="pt-2">
                <Slider
                  defaultValue={[0, 1000]}
                  max={1000}
                  step={10}
                  onValueChange={(value) => handleFilterChange('priceRange', value)}
                />
              </div>
              <div className="flex justify-between text-sm text-muted-foreground mt-2">
                <span>${filters.priceRange[0]}</span>
                <span>${filters.priceRange[1]}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <Card key={item.id}>
            <CardHeader>
              <img
                src={item.image}
                alt={item.name}
                className="w-full aspect-square object-cover rounded-lg"
              />
            </CardHeader>
            <CardContent>
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-sm text-muted-foreground">{item.description}</p>
              <p className="text-lg font-bold mt-2">${item.price}</p>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" size="icon" onClick={() => toggleFavorite(item.id)}>
                <Heart
                  className={favorites.includes(item.id) ? 'fill-primary' : ''}
                />
              </Button>
              <Button variant="outline" size="icon">
                <Share2 />
              </Button>
              <Button onClick={() => addToWishlist(item.id)}>
                <ShoppingCart className="mr-2 h-4 w-4" />
                {t('catalog.addToCart')}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}