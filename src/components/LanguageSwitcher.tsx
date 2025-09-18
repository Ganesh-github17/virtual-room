import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Globe, ChevronDown } from 'lucide-react';

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
];

interface LanguageSwitcherProps {
  variant?: 'default' | 'minimal';
}

const LanguageSwitcher = ({ variant = 'default' }: LanguageSwitcherProps) => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

  const handleLanguageChange = (languageCode: string) => {
    i18n.changeLanguage(languageCode);
    setIsOpen(false);
  };

  if (variant === 'minimal') {
    return (
      <div className="relative">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsOpen(!isOpen)}
          className="glass hover:glow-accent transition-all duration-300"
        >
          <span className="text-lg mr-2">{currentLanguage.flag}</span>
          <span className="hidden sm:inline text-sm">{currentLanguage.code.toUpperCase()}</span>
          <ChevronDown className="w-3 h-3 ml-1" />
        </Button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full right-0 mt-2 z-50"
            >
              <Card className="glass glow-accent p-2 min-w-[140px]">
                {languages.map((language) => (
                  <Button
                    key={language.code}
                    variant="ghost"
                    size="sm"
                    onClick={() => handleLanguageChange(language.code)}
                    className={`w-full justify-start mb-1 last:mb-0 ${
                      language.code === i18n.language 
                        ? 'bg-primary/20 text-primary' 
                        : 'hover:bg-accent/20'
                    }`}
                  >
                    <span className="text-lg mr-2">{language.flag}</span>
                    <span className="text-sm">{language.name}</span>
                  </Button>
                ))}
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="relative">
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="glass border-border/50 hover:glow-accent transition-all duration-300"
      >
        <Globe className="w-4 h-4 mr-2" />
        <span className="text-lg mr-2">{currentLanguage.flag}</span>
        <span className="hidden sm:inline">{currentLanguage.name}</span>
        <ChevronDown className="w-4 h-4 ml-2" />
      </Button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />
            
            {/* Dropdown */}
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full right-0 mt-2 z-50"
            >
              <Card className="glass glow-accent p-3 min-w-[200px]">
                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-foreground mb-3">Select Language</h4>
                  {languages.map((language) => (
                    <motion.div
                      key={language.code}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleLanguageChange(language.code)}
                        className={`w-full justify-start ${
                          language.code === i18n.language 
                            ? 'bg-primary/20 text-primary' 
                            : 'hover:bg-accent/20'
                        }`}
                      >
                        <span className="text-xl mr-3">{language.flag}</span>
                        <div className="text-left">
                          <p className="text-sm font-medium">{language.name}</p>
                          <p className="text-xs text-muted-foreground">{language.code.toUpperCase()}</p>
                        </div>
                        {language.code === i18n.language && (
                          <Badge variant="secondary" className="ml-auto text-xs">
                            Active
                          </Badge>
                        )}
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LanguageSwitcher;