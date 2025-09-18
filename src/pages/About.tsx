import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  Target, 
  Users, 
  Zap,
  Brain,
  Globe,
  Award,
  TrendingUp,
  Heart,
  Shield,
  Leaf,
  ArrowRight
} from 'lucide-react';

const About = () => {
  const { t } = useTranslation();

  const values = [
    {
      icon: Brain,
      title: 'Innovation',
      description: 'Pushing boundaries with cutting-edge AI and 3D technology'
    },
    {
      icon: Users,
      title: 'User-Centric',
      description: 'Designing experiences that put our users first'
    },
    {
      icon: Leaf,
      title: 'Sustainability',
      description: 'Reducing fashion waste through smart virtual try-ons'
    },
    {
      icon: Shield,
      title: 'Privacy',
      description: 'Protecting user data with enterprise-grade security'
    }
  ];

  const milestones = [
    {
      year: '2023',
      title: 'Company Founded',
      description: 'Started with a vision to revolutionize online fashion shopping'
    },
    {
      year: '2024',
      title: 'AI Engine Launch',
      description: 'Released our proprietary 3D avatar generation technology'
    },
    {
      year: '2024',
      title: '50K+ Users',
      description: 'Reached significant user milestone with 94% satisfaction rate'
    },
    {
      year: '2024',
      title: 'Global Expansion',
      description: 'Launched multilingual support for worldwide accessibility'
    }
  ];

  const team = [
    {
      name: 'Sarah Chen',
      role: 'CEO & Co-Founder',
      bio: 'Former Tesla AI Engineer with 10+ years in computer vision',
      avatar: '👩‍💼'
    },
    {
      name: 'Alex Rodriguez',
      role: 'CTO & Co-Founder', 
      bio: 'Ex-Meta 3D Graphics specialist, PhD in Machine Learning',
      avatar: '👨‍💻'
    },
    {
      name: 'Emma Thompson',
      role: 'Head of Design',
      bio: 'Award-winning UX designer from Apple and Google',
      avatar: '👩‍🎨'
    },
    {
      name: 'Marcus Johnson',
      role: 'Head of AI',
      bio: 'Former OpenAI researcher specializing in computer vision',
      avatar: '👨‍🔬'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/20" />
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-4xl mx-auto"
          >
            <Badge className="bg-gradient-primary text-primary-foreground px-6 py-2 text-sm font-medium mb-8">
              <Sparkles className="w-4 h-4 mr-2" />
              {t('nav.about')}
            </Badge>

            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-holographic bg-clip-text text-transparent">
                Revolutionizing Fashion with AI
              </span>
            </h1>

            <p className="text-xl text-muted-foreground leading-relaxed">
              We're on a mission to transform how people shop for clothes online, 
              making fashion more accessible, sustainable, and personalized through 
              cutting-edge artificial intelligence and 3D technology.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <Badge className="bg-gradient-accent text-accent-foreground mb-6 px-4 py-2">
                <Target className="w-4 h-4 mr-2" />
                Our Mission
              </Badge>
              
              <h2 className="text-4xl font-bold text-foreground mb-6">
                Making Fashion Accessible to Everyone
              </h2>
              
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Traditional online shopping is broken. Over 30% of online clothing purchases 
                are returned due to poor fit, leading to massive waste and frustration. 
                We're changing that with AI-powered virtual fitting technology.
              </p>

              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Our advanced 3D avatar system creates personalized representations that 
                help you see exactly how clothes will fit before you buy, reducing returns 
                and increasing satisfaction.
              </p>

              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">94%</div>
                  <div className="text-sm text-muted-foreground">Accuracy Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-2">50K+</div>
                  <div className="text-sm text-muted-foreground">Happy Users</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">40%</div>
                  <div className="text-sm text-muted-foreground">Return Reduction</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-2">10K+</div>
                  <div className="text-sm text-muted-foreground">Clothing Items</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="glass glow-primary p-8">
                <div className="aspect-square bg-gradient-secondary rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-glow">
                      <Globe className="w-12 h-12 text-primary-foreground" />
                    </div>
                    <h4 className="text-xl font-bold text-foreground mb-2">Global Impact</h4>
                    <p className="text-muted-foreground">Serving users worldwide</p>
                    <div className="mt-4 flex justify-center gap-2">
                      <span className="text-2xl">🇺🇸</span>
                      <span className="text-2xl">🇪🇸</span>
                      <span className="text-2xl">🇫🇷</span>
                      <span className="text-2xl">🇩🇪</span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5" />
        
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="bg-gradient-primary text-primary-foreground mb-6 px-4 py-2">
              <Heart className="w-4 h-4 mr-2" />
              Our Values
            </Badge>
            <h2 className="text-4xl font-bold text-foreground mb-6">
              What Drives Us Forward
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our core values guide every decision we make and shape the future of fashion technology.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <Card className="glass hover:glow-accent transition-all duration-500 h-full">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                      <value.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-3">{value.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="bg-gradient-accent text-accent-foreground mb-6 px-4 py-2">
              <TrendingUp className="w-4 h-4 mr-2" />
              Our Journey
            </Badge>
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Milestones & Achievements
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`flex items-center gap-8 mb-12 ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                <div className="flex-1">
                  <Card className="glass hover:glow-accent transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <Badge className="bg-gradient-primary text-primary-foreground px-3 py-1">
                          {milestone.year}
                        </Badge>
                        <Award className="w-5 h-5 text-accent" />
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-2">
                        {milestone.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {milestone.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="w-4 h-4 bg-gradient-primary rounded-full flex-shrink-0 relative">
                  {index < milestones.length - 1 && (
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 w-0.5 h-16 bg-gradient-to-b from-primary to-transparent" />
                  )}
                </div>
                
                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-primary/5" />
        
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="bg-gradient-primary text-primary-foreground mb-6 px-4 py-2">
              <Users className="w-4 h-4 mr-2" />
              Our Team
            </Badge>
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Meet the Innovators
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our world-class team combines expertise in AI, fashion, and user experience 
              to create revolutionary shopping experiences.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <Card className="glass hover:glow-accent transition-all duration-500">
                  <CardContent className="p-6 text-center">
                    <div className="text-6xl mb-4">{member.avatar}</div>
                    <h3 className="text-xl font-bold text-foreground mb-2">{member.name}</h3>
                    <p className="text-primary font-medium mb-3">{member.role}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {member.bio}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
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
                    Join Our Innovation Journey
                  </h2>
                  
                  <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                    Be part of the fashion revolution. Experience the future of online shopping 
                    with our AI-powered virtual fitting room technology.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/fitting-room">
                      <Button 
                        size="lg" 
                        className="bg-gradient-primary hover:opacity-90 transition-opacity text-lg px-8 py-4 h-auto"
                      >
                        <Zap className="w-5 h-5 mr-2" />
                        Try Virtual Fitting
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Button>
                    </Link>
                    
                    <Link to="/contact">
                      <Button 
                        variant="outline" 
                        size="lg"
                        className="glass border-border/50 hover:glow-accent text-lg px-8 py-4 h-auto"
                      >
                        Contact Us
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

export default About;