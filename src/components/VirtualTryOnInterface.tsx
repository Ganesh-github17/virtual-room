import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Camera, 
  Upload, 
  Play, 
  Pause, 
  RotateCcw, 
  Download, 
  Share, 
  Sparkles,
  Eye,
  Settings,
  Zap,
  AlertCircle
} from 'lucide-react';
import { toast } from 'sonner';

interface VirtualTryOnInterfaceProps {
  currentOutfit?: {
    items: Array<{
      id: string;
      name: string;
      type: string;
      color: string;
    }>;
  };
}

const VirtualTryOnInterface = ({ currentOutfit }: VirtualTryOnInterfaceProps) => {
  const [isWebcamActive, setIsWebcamActive] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [tryOnMode, setTryOnMode] = useState<'live' | 'upload' | 'avatar'>('avatar');
  const [processingProgress, setProcessingProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const startWebcam = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: 640, 
          height: 480,
          facingMode: 'user'
        } 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsWebcamActive(true);
        toast.success('Camera activated!', {
          description: 'Point the camera at yourself to start virtual try-on.',
        });
      }
    } catch (error) {
      toast.error('Camera access denied', {
        description: 'Please enable camera access to use live try-on.',
      });
    }
  }, []);

  const stopWebcam = useCallback(() => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
      setIsWebcamActive(false);
      toast.info('Camera deactivated');
    }
  }, []);

  const simulateProcessing = useCallback(async () => {
    setIsProcessing(true);
    setProcessingProgress(0);
    
    // Simulate AI processing steps
    const steps = [
      { progress: 20, message: 'Detecting body landmarks...' },
      { progress: 40, message: 'Analyzing body measurements...' },
      { progress: 60, message: 'Fitting clothing model...' },
      { progress: 80, message: 'Applying realistic shadows...' },
      { progress: 100, message: 'Rendering final result...' },
    ];
    
    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setProcessingProgress(step.progress);
      toast.info(step.message);
    }
    
    setIsProcessing(false);
    toast.success('Virtual try-on complete!', {
      description: 'Your personalized fitting is ready.',
    });
  }, []);

  const handleFileUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        // Handle image upload
        toast.success('Image uploaded!', {
          description: 'Processing your photo for virtual try-on...',
        });
        simulateProcessing();
      };
      reader.readAsDataURL(file);
    }
  }, [simulateProcessing]);

  const TryOnModeCard = ({ 
    mode, 
    title, 
    description, 
    icon, 
    isActive, 
    onClick, 
    comingSoon = false 
  }: {
    mode: string;
    title: string;
    description: string;
    icon: React.ReactNode;
    isActive: boolean;
    onClick: () => void;
    comingSoon?: boolean;
  }) => (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <Card 
        className={`glass cursor-pointer transition-all duration-300 ${
          isActive ? 'glow-primary border-primary' : 'hover:glow-accent'
        } ${comingSoon ? 'opacity-60' : ''}`}
        onClick={!comingSoon ? onClick : undefined}
      >
        <CardContent className="p-6 text-center">
          <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
            isActive ? 'bg-gradient-primary' : 'bg-gradient-secondary'
          }`}>
            {icon}
          </div>
          <h3 className="font-semibold text-foreground mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
          {comingSoon && (
            <Badge className="mt-3 bg-gradient-accent">
              <Sparkles className="w-3 h-3 mr-1" />
              Coming Soon
            </Badge>
          )}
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
          Virtual Try-On Studio
        </h2>
        <p className="text-muted-foreground">Experience realistic AI-powered clothing visualization</p>
      </div>

      {/* Try-On Mode Selection */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <TryOnModeCard
          mode="avatar"
          title="3D Avatar"
          description="Use your personalized 3D avatar for instant try-on"
          icon={<Eye className="w-8 h-8 text-foreground" />}
          isActive={tryOnMode === 'avatar'}
          onClick={() => setTryOnMode('avatar')}
        />
        <TryOnModeCard
          mode="upload"
          title="Photo Upload"
          description="Upload your photo for virtual fitting"
          icon={<Upload className="w-8 h-8 text-foreground" />}
          isActive={tryOnMode === 'upload'}
          onClick={() => setTryOnMode('upload')}
          comingSoon
        />
        <TryOnModeCard
          mode="live"
          title="Live Camera"
          description="Real-time try-on with your webcam"
          icon={<Camera className="w-8 h-8 text-foreground" />}
          isActive={tryOnMode === 'live'}
          onClick={() => setTryOnMode('live')}
          comingSoon
        />
      </div>

      {/* Main Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Try-On Viewer */}
        <div className="lg:col-span-2">
          <Card className="glass glow-primary h-[600px]">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-primary" />
                  Virtual Try-On
                </CardTitle>
                <div className="flex gap-2">
                  <Button variant="secondary" size="sm" className="glass">
                    <Settings className="w-4 h-4" />
                  </Button>
                  <Button variant="secondary" size="sm" className="glass">
                    <Share className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="relative p-6 h-[500px]">
              <AnimatePresence mode="wait">
                {tryOnMode === 'avatar' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full flex items-center justify-center"
                  >
                    <div className="text-center space-y-4">
                      <div className="w-32 h-32 mx-auto bg-gradient-primary rounded-full flex items-center justify-center animate-pulse-glow">
                        <Eye className="w-16 h-16 text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-foreground mb-2">3D Avatar Ready</h3>
                        <p className="text-muted-foreground">
                          Your avatar is displayed in the main view. Select clothing to see how it fits!
                        </p>
                      </div>
                      {currentOutfit && currentOutfit.items.length > 0 && (
                        <div className="space-y-2">
                          <p className="text-sm font-medium text-foreground">Currently Wearing:</p>
                          <div className="flex flex-wrap gap-2 justify-center">
                            {currentOutfit.items.map((item, index) => (
                              <Badge key={index} variant="secondary" className="bg-gradient-accent">
                                {item.name}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}

                {tryOnMode === 'live' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full"
                  >
                    <div className="relative w-full h-full bg-secondary/20 rounded-lg overflow-hidden">
                      {isWebcamActive ? (
                        <video
                          ref={videoRef}
                          autoPlay
                          playsInline
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="h-full flex items-center justify-center">
                          <div className="text-center space-y-4">
                            <Camera className="w-16 h-16 mx-auto text-muted-foreground" />
                            <div>
                              <h3 className="text-lg font-semibold text-foreground">Camera Not Active</h3>
                              <p className="text-muted-foreground">Click start to begin live try-on</p>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      {/* Camera Controls */}
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                        <Button
                          onClick={isWebcamActive ? stopWebcam : startWebcam}
                          className={isWebcamActive ? 'bg-destructive hover:bg-destructive/90' : 'bg-gradient-primary'}
                        >
                          {isWebcamActive ? (
                            <>
                              <Pause className="w-4 h-4 mr-2" />
                              Stop Camera
                            </>
                          ) : (
                            <>
                              <Play className="w-4 h-4 mr-2" />
                              Start Camera
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {tryOnMode === 'upload' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full flex items-center justify-center"
                  >
                    <div className="text-center space-y-6">
                      <div className="w-32 h-32 mx-auto border-2 border-dashed border-muted-foreground/50 rounded-lg flex items-center justify-center">
                        <Upload className="w-16 h-16 text-muted-foreground" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-foreground mb-2">Upload Your Photo</h3>
                        <p className="text-muted-foreground mb-4">
                          Upload a full-body photo for accurate virtual fitting
                        </p>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="hidden"
                          id="photo-upload"
                        />
                        <label htmlFor="photo-upload">
                          <Button className="bg-gradient-primary hover:opacity-90 cursor-pointer">
                            <Upload className="w-4 h-4 mr-2" />
                            Choose Photo
                          </Button>
                        </label>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Processing Overlay */}
              <AnimatePresence>
                {isProcessing && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-background/90 backdrop-blur-sm flex items-center justify-center"
                  >
                    <div className="text-center space-y-4 max-w-sm">
                      <div className="w-16 h-16 mx-auto bg-gradient-primary rounded-full flex items-center justify-center animate-pulse">
                        <Sparkles className="w-8 h-8 text-primary-foreground animate-spin" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-2">AI Processing</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          Creating your virtual try-on experience...
                        </p>
                        <Progress value={processingProgress} className="w-full" />
                        <p className="text-xs text-muted-foreground mt-2">{processingProgress}% complete</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </div>

        {/* Control Panel */}
        <div className="space-y-4">
          {/* Current Outfit */}
          <Card className="glass">
            <CardHeader>
              <CardTitle className="text-lg">Current Outfit</CardTitle>
              <CardDescription>Items you're currently trying on</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {currentOutfit && currentOutfit.items.length > 0 ? (
                currentOutfit.items.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                    <div>
                      <p className="font-medium text-foreground">{item.name}</p>
                      <p className="text-sm text-muted-foreground capitalize">{item.type}</p>
                    </div>
                    <div 
                      className="w-6 h-6 rounded-full border border-border"
                      style={{ backgroundColor: item.color }}
                    />
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <AlertCircle className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                  <p className="text-muted-foreground">No items selected</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Browse the catalog to add items
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="glass">
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                className="w-full bg-gradient-primary hover:opacity-90"
                onClick={simulateProcessing}
                disabled={isProcessing}
              >
                <Sparkles className="w-4 h-4 mr-2" />
                {isProcessing ? 'Processing...' : 'Generate Try-On'}
              </Button>
              
              <div className="grid grid-cols-2 gap-2">
                <Button variant="secondary" size="sm" className="glass">
                  <RotateCcw className="w-4 h-4 mr-1" />
                  Reset
                </Button>
                <Button variant="secondary" size="sm" className="glass">
                  <Download className="w-4 h-4 mr-1" />
                  Save
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Settings */}
          <Card className="glass">
            <CardHeader>
              <CardTitle className="text-lg">Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="quality" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="quality">Quality</TabsTrigger>
                  <TabsTrigger value="lighting">Lighting</TabsTrigger>
                </TabsList>
                <TabsContent value="quality" className="space-y-3 mt-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Render Quality</label>
                    <select className="w-full p-2 rounded border bg-background text-foreground">
                      <option>High (Recommended)</option>
                      <option>Medium</option>
                      <option>Low (Faster)</option>
                    </select>
                  </div>
                </TabsContent>
                <TabsContent value="lighting" className="space-y-3 mt-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Lighting Scene</label>
                    <select className="w-full p-2 rounded border bg-background text-foreground">
                      <option>Studio</option>
                      <option>Natural</option>
                      <option>Indoor</option>
                      <option>Outdoor</option>
                    </select>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  );
};

export default VirtualTryOnInterface;