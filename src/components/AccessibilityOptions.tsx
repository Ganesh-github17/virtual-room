import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Settings2 } from 'lucide-react';

interface AccessibilityOptions {
  highContrast: boolean;
  largeText: boolean;
  reducedMotion: boolean;
  screenReader: boolean;
}

export function AccessibilityOptions() {
  const { t } = useTranslation();
  const [options, setOptions] = useState<AccessibilityOptions>({
    highContrast: false,
    largeText: false,
    reducedMotion: false,
    screenReader: false,
  });

  const handleOptionChange = (option: keyof AccessibilityOptions) => {
    setOptions(prev => {
      const newOptions = { ...prev, [option]: !prev[option] };
      
      // Apply accessibility changes
      document.documentElement.classList.toggle('high-contrast', newOptions.highContrast);
      document.documentElement.classList.toggle('large-text', newOptions.largeText);
      document.documentElement.classList.toggle('reduced-motion', newOptions.reducedMotion);
      
      return newOptions;
    });
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon">
          <Settings2 className="h-5 w-5" />
          <span className="sr-only">{t('accessibility.openMenu')}</span>
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>{t('accessibility.title')}</SheetTitle>
          <SheetDescription>
            {t('accessibility.description')}
          </SheetDescription>
        </SheetHeader>
        <div className="py-6 space-y-6">
          <div className="flex items-center justify-between">
            <Label htmlFor="high-contrast" className="flex flex-col">
              <span className="font-medium">{t('accessibility.highContrast')}</span>
              <span className="text-sm text-muted-foreground">
                {t('accessibility.highContrastDescription')}
              </span>
            </Label>
            <Switch
              id="high-contrast"
              checked={options.highContrast}
              onCheckedChange={() => handleOptionChange('highContrast')}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="large-text" className="flex flex-col">
              <span className="font-medium">{t('accessibility.largeText')}</span>
              <span className="text-sm text-muted-foreground">
                {t('accessibility.largeTextDescription')}
              </span>
            </Label>
            <Switch
              id="large-text"
              checked={options.largeText}
              onCheckedChange={() => handleOptionChange('largeText')}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="reduced-motion" className="flex flex-col">
              <span className="font-medium">{t('accessibility.reducedMotion')}</span>
              <span className="text-sm text-muted-foreground">
                {t('accessibility.reducedMotionDescription')}
              </span>
            </Label>
            <Switch
              id="reduced-motion"
              checked={options.reducedMotion}
              onCheckedChange={() => handleOptionChange('reducedMotion')}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="screen-reader" className="flex flex-col">
              <span className="font-medium">{t('accessibility.screenReader')}</span>
              <span className="text-sm text-muted-foreground">
                {t('accessibility.screenReaderDescription')}
              </span>
            </Label>
            <Switch
              id="screen-reader"
              checked={options.screenReader}
              onCheckedChange={() => handleOptionChange('screenReader')}
            />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}