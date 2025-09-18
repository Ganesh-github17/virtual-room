import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Sparkles, 
  Play, 
  ArrowRight,
  User,
  Shirt,
  Target,
  Leaf,
  Zap,
  Camera,
  Brain,
  Shield,
  Star,
  Users,
  TrendingUp
} from 'lucide-react';

const Home = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: User,
      titleKey: 'home.features.avatar.title',
      descriptionKey: 'home.features.avatar.description',
      gradient: 'bg-gradient-primary',
      delay: 0.2
    },
    {
      icon: Shirt,
      titleKey: 'home.features.tryOn.title', 
      descriptionKey: 'home.features.tryOn.description',
      gradient: 'bg-gradient-accent',
      delay: 0.3
    },
    {
      icon: Target,
      titleKey: 'home.features.size.title',
      descriptionKey: 'home.features.size.description',
      gradient: 'bg-gradient-primary',
      delay: 0.4
    },
    {
      icon: Leaf,
      titleKey: 'home.features.sustainable.title',
      descriptionKey: 'home.features.sustainable.description',
      gradient: 'bg-gradient-accent',
      delay: 0.5
    }
  ];

  const stats = [
    { icon: Users, value: '50K+', label: 'Active Users' },
    { icon: Shirt, value: '10K+', label: 'Clothing Items' },
    { icon: Star, value: '4.9', label: 'User Rating' },
    { icon: TrendingUp, value: '94%', label: 'Accuracy Rate' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/20" />
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            {/* Hero Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <Badge className="bg-gradient-primary text-primary-foreground px-6 py-2 text-sm font-medium">
                <Sparkles className="w-4 h-4 mr-2" />
                AI-Powered Fashion Technology
              </Badge>
            </motion.div>

            {/* Hero Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-5xl md:text-7xl font-bold mb-6"
            >
              <span className="bg-gradient-holographic bg-clip-text text-transparent">
                {t('home.hero.title')}
              </span>
            </motion.h1>

            {/* Hero Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="text-xl md:text-2xl text-accent mb-4"
            >
              {t('home.hero.subtitle')}
            </motion.p>

            {/* Hero Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              {t('home.hero.description')}
            </motion.p>

            {/* Hero CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link to="/fitting-room">
                <Button 
                  size="lg" 
                  className="bg-gradient-primary hover:opacity-90 transition-opacity glow-primary text-lg px-8 py-4 h-auto"
                >
                  <Zap className="w-5 h-5 mr-2" />
                  {t('home.hero.cta')}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              
              <Button 
                variant="outline" 
                size="lg"
                className="glass border-border/50 hover:glow-accent text-lg px-8 py-4 h-auto"
              >
                <Play className="w-5 h-5 mr-2" />
                {t('home.hero.watchDemo')}
              </Button>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.0 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-2xl mx-auto"
            >
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <stat.icon className="w-5 h-5 text-primary mr-2" />
                    <span className="text-2xl font-bold text-foreground">{stat.value}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-3 bg-primary rounded-full mt-2"
            />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="bg-gradient-accent text-accent-foreground mb-6 px-4 py-2">
              <Brain className="w-4 h-4 mr-2" />
              Revolutionary Technology
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-holographic bg-clip-text text-transparent">
                {t('home.features.title')}
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t('home.features.subtitle')}
            </p>
          </motion.div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: feature.delay }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <Card className="glass hover:glow-accent transition-all duration-500 h-full">
                  <CardContent className="p-8">
                    <div className={`w-16 h-16 ${feature.gradient} rounded-2xl flex items-center justify-center mb-6`}>
                      <feature.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-foreground mb-4">
                      {t(feature.titleKey)}
                    </h3>
                    
                    <p className="text-muted-foreground leading-relaxed">
                      {t(feature.descriptionKey)}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Showcase */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5" />
        
        <div className="container mx-auto px-4 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <Badge className="bg-gradient-primary text-primary-foreground mb-6 px-4 py-2">
                <Shield className="w-4 h-4 mr-2" />
                Advanced AI Technology
              </Badge>
              
              <h2 className="text-4xl font-bold text-foreground mb-6">
                Next-Generation Virtual Fitting
              </h2>
              
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Our proprietary AI algorithms analyze your body measurements and create 
                incredibly accurate 3D avatars. Experience realistic clothing simulation 
                with advanced physics and material properties.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span className="text-foreground">Real-time 3D clothing simulation</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full" />
                  <span className="text-foreground">Advanced body landmark detection</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span className="text-foreground">Personalized size recommendations</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full" />
                  <span className="text-foreground">Face integration technology</span>
                </div>
              </div>

              <Link to="/fitting-room">
                <Button className="bg-gradient-primary hover:opacity-90 transition-opacity">
                  <Camera className="w-4 h-4 mr-2" />
                  Try It Now
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>

            {/* Visual */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative">
                <Card className="glass glow-primary p-8">
                  <div className="aspect-square bg-gradient-secondary rounded-2xl flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-24 h-24 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-glow">
                        <Sparkles className="w-12 h-12 text-primary-foreground" />
                      </div>
                      <h4 className="text-xl font-bold text-foreground mb-2">3D Avatar Engine</h4>
                      <p className="text-muted-foreground">Powered by Advanced AI</p>
                    </div>
                  </div>
                </Card>
                
                {/* Floating Elements */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -top-4 -right-4"
                >
                  <Badge className="bg-gradient-accent text-accent-foreground">
                    <Zap className="w-3 h-3 mr-1" />
                    AI Powered
                  </Badge>
                </motion.div>
                
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                  className="absolute -bottom-4 -left-4"
                >
                  <Badge className="bg-gradient-primary text-primary-foreground">
                    <User className="w-3 h-3 mr-1" />
                    Personalized
                  </Badge>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <Card className="glass glow-primary">
              <CardContent className="p-12 text-center">
                <div className="max-w-3xl mx-auto">
                  <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-8">
                    <Sparkles className="w-10 h-10 text-primary-foreground" />
                  </div>
                  
                  <h2 className="text-4xl font-bold text-foreground mb-6">
                    Ready to Transform Your Shopping Experience?
                  </h2>
                  
                  <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                    Join thousands of users who have revolutionized the way they shop for clothes. 
                    Create your personalized 3D avatar and start virtual try-ons today.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/fitting-room">
                      <Button 
                        size="lg" 
                        className="bg-gradient-primary hover:opacity-90 transition-opacity text-lg px-8 py-4 h-auto"
                      >
                        <Zap className="w-5 h-5 mr-2" />
                        Get Started Free
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Button>
                    </Link>
                    
                    <Link to="/about">
                      <Button 
                        variant="outline" 
                        size="lg"
                        className="glass border-border/50 hover:glow-accent text-lg px-8 py-4 h-auto"
                      >
                        Learn More
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;