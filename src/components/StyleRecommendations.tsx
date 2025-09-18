import { useTranslation } from 'react-i18next';
import { useMeasurementsStore } from '@/store/measurementsStore';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Heart, Share2, Sparkles, TrendingUp } from 'lucide-react';

interface StyleRecommendation {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  tags: string[];
  trending?: boolean;
}

export function StyleRecommendations() {
  const { t } = useTranslation();
  const { favorites, toggleFavorite } = useMeasurementsStore();

  // This would come from your recommendation engine
  const recommendations: StyleRecommendation[] = [
    {
      id: 'rec1',
      title: 'Summer Casual',
      description: 'Light and breezy outfit perfect for summer days',
      image: '/recommendations/summer-casual.jpg',
      category: 'casual',
      tags: ['summer', 'casual', 'trendy'],
      trending: true,
    },
    // Add more recommendations
  ];

  const trendingStyles = recommendations.filter(rec => rec.trending);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          {t('recommendations.title')}
        </CardTitle>
        <CardDescription>
          {t('recommendations.description')}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="recommended">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="recommended">
              {t('recommendations.personalised')}
            </TabsTrigger>
            <TabsTrigger value="trending">
              <TrendingUp className="mr-2 h-4 w-4" />
              {t('recommendations.trending')}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="recommended">
            <ScrollArea className="h-[400px] pr-4">
              <div className="space-y-4">
                {recommendations.map((rec) => (
                  <Card key={rec.id}>
                    <div className="flex gap-4 p-4">
                      <img
                        src={rec.image}
                        alt={rec.title}
                        className="w-32 h-32 object-cover rounded-lg"
                      />
                      <div className="flex-1 space-y-2">
                        <h3 className="font-semibold">{rec.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {rec.description}
                        </p>
                        <div className="flex gap-2">
                          {rec.tags.map((tag) => (
                            <Badge key={tag} variant="secondary">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => toggleFavorite(rec.id)}
                          >
                            <Heart
                              className={`h-4 w-4 mr-2 ${
                                favorites.includes(rec.id) ? 'fill-primary' : ''
                              }`}
                            />
                            {t('recommendations.save')}
                          </Button>
                          <Button variant="outline" size="sm">
                            <Share2 className="h-4 w-4 mr-2" />
                            {t('recommendations.share')}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="trending">
            <ScrollArea className="h-[400px] pr-4">
              <div className="space-y-4">
                {trendingStyles.map((style) => (
                  <Card key={style.id}>
                    <div className="flex gap-4 p-4">
                      <img
                        src={style.image}
                        alt={style.title}
                        className="w-32 h-32 object-cover rounded-lg"
                      />
                      <div className="flex-1 space-y-2">
                        <h3 className="font-semibold flex items-center gap-2">
                          {style.title}
                          <TrendingUp className="h-4 w-4 text-primary" />
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {style.description}
                        </p>
                        <div className="flex gap-2">
                          {style.tags.map((tag) => (
                            <Badge key={tag} variant="secondary">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => toggleFavorite(style.id)}
                          >
                            <Heart
                              className={`h-4 w-4 mr-2 ${
                                favorites.includes(style.id) ? 'fill-primary' : ''
                              }`}
                            />
                            {t('recommendations.save')}
                          </Button>
                          <Button variant="outline" size="sm">
                            <Share2 className="h-4 w-4 mr-2" />
                            {t('recommendations.share')}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}