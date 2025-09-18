import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Home, 
  Sparkles, 
  Menu, 
  X, 
  Shirt,
  Info,
  Mail,
  Zap
} from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';

const Navigation = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { 
      path: '/', 
      label: t('nav.home'), 
      icon: Home,
      badge: null
    },
    { 
      path: '/fitting-room', 
      label: t('nav.fittingRoom'), 
      icon: Shirt,
      badge: 'AI'
    },
    { 
      path: '/about', 
      label: t('nav.about'), 
      icon: Info,
      badge: null
    },
    { 
      path: '/contact', 
      label: t('nav.contact'), 
      icon: Mail,
      badge: null
    },
  ];

  const isActive = (path: string) => location.pathname === path;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? 'glass border-b border-border/50 backdrop-blur-xl' 
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <motion.div 
                className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center"
                whileHover={{ scale: 1.05, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Sparkles className="w-6 h-6 text-primary-foreground" />
              </motion.div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold bg-gradient-holographic bg-clip-text text-transparent">
                  VirtualFit
                </h1>
                <p className="text-xs text-muted-foreground -mt-1">AI Fashion</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="relative group"
                >
                  <Button
                    variant={isActive(item.path) ? "default" : "ghost"}
                    size="sm"
                    className={`transition-all duration-300 ${
                      isActive(item.path)
                        ? 'bg-gradient-primary text-primary-foreground glow-primary'
                        : 'hover:bg-accent/20 hover:glow-accent'
                    }`}
                  >
                    <item.icon className="w-4 h-4 mr-2" />
                    <span>{item.label}</span>
                    {item.badge && (
                      <Badge 
                        variant="secondary" 
                        className="ml-2 text-xs bg-gradient-accent"
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </Button>
                  
                  {/* Active indicator */}
                  {isActive(item.path) && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-primary rounded-full"
                      initial={false}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-3">
              {/* Language Switcher */}
              <LanguageSwitcher variant="minimal" />
              
              <Separator orientation="vertical" className="h-6 hidden md:block" />
              
              {/* CTA Button - Desktop */}
              <Link to="/fitting-room" className="hidden md:block">
                <Button 
                  className="bg-gradient-primary hover:opacity-90 transition-opacity glow-primary"
                  size="sm"
                >
                  <Zap className="w-4 h-4 mr-2" />
                  Try Virtual Fitting
                </Button>
              </Link>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleMobileMenu}
                className="md:hidden glass hover:glow-accent"
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden"
              onClick={toggleMobileMenu}
            />
            
            {/* Mobile Menu Panel */}
            <motion.div
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-16 right-0 w-80 max-w-[90vw] h-[calc(100vh-4rem)] glass border-l border-border/50 z-50 md:hidden"
            >
              <div className="p-6 space-y-6">
                {/* Navigation Items */}
                <div className="space-y-3">
                  <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                    Navigation
                  </h3>
                  {navItems.map((item, index) => (
                    <motion.div
                      key={item.path}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        to={item.path}
                        onClick={toggleMobileMenu}
                        className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
                          isActive(item.path)
                            ? 'bg-gradient-primary text-primary-foreground glow-primary'
                            : 'hover:bg-accent/20 hover:glow-accent'
                        }`}
                      >
                        <item.icon className="w-5 h-5" />
                        <span className="font-medium">{item.label}</span>
                        {item.badge && (
                          <Badge 
                            variant="secondary" 
                            className="ml-auto text-xs bg-gradient-accent"
                          >
                            {item.badge}
                          </Badge>
                        )}
                      </Link>
                    </motion.div>
                  ))}
                </div>

                <Separator className="bg-border/50" />

                {/* CTA Section */}
                <div className="space-y-3">
                  <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                    Get Started
                  </h3>
                  <Link to="/fitting-room" onClick={toggleMobileMenu}>
                    <Button 
                      className="w-full bg-gradient-primary hover:opacity-90 transition-opacity glow-primary"
                      size="lg"
                    >
                      <Zap className="w-5 h-5 mr-2" />
                      Start Virtual Fitting
                    </Button>
                  </Link>
                </div>

                <Separator className="bg-border/50" />

                {/* Language Section */}
                <div className="space-y-3">
                  <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                    Language
                  </h3>
                  <LanguageSwitcher />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Spacer for fixed navigation */}
      <div className="h-16" />
    </>
  );
};

export default Navigation;