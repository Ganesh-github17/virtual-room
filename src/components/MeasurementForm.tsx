import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Ruler, Camera, Sparkles, CheckCircle2, User } from 'lucide-react';
import { toast } from 'sonner';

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

interface MeasurementFormProps {
  onMeasurementsUpdate: (measurements: MeasurementData) => void;
  initialData?: Partial<MeasurementData>;
}

const MeasurementForm = ({ onMeasurementsUpdate, initialData }: MeasurementFormProps) => {
  const [measurements, setMeasurements] = useState<MeasurementData>({
    height: initialData?.height || 170,
    weight: initialData?.weight || 70,
    chest: initialData?.chest || 90,
    waist: initialData?.waist || 75,
    hips: initialData?.hips || 95,
    inseam: initialData?.inseam || 80,
    shoulderWidth: initialData?.shoulderWidth || 40,
    armLength: initialData?.armLength || 60,
    gender: initialData?.gender || 'male',
    preferredFit: initialData?.preferredFit || 'regular',
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const validateMeasurements = () => {
    const errors: Record<string, string> = {};
    
    if (measurements.height < 140 || measurements.height > 220) {
      errors.height = 'Height must be between 140-220 cm';
    }
    if (measurements.weight < 40 || measurements.weight > 200) {
      errors.weight = 'Weight must be between 40-200 kg';
    }
    if (measurements.chest < 60 || measurements.chest > 150) {
      errors.chest = 'Chest measurement must be between 60-150 cm';
    }
    if (measurements.waist < 50 || measurements.waist > 130) {
      errors.waist = 'Waist measurement must be between 50-130 cm';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (field: keyof MeasurementData, value: string | number) => {
    setMeasurements(prev => ({
      ...prev,
      [field]: typeof value === 'string' ? parseFloat(value) || 0 : value
    }));
    
    // Clear validation error when user starts typing
    if (validationErrors[field]) {
      setValidationErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleSubmit = async () => {
    if (!validateMeasurements()) {
      toast.error('Please correct the measurement errors');
      return;
    }

    setIsProcessing(true);
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    onMeasurementsUpdate(measurements);
    setIsProcessing(false);
    
    toast.success('Avatar updated with your measurements!', {
      description: 'Your 3D avatar has been generated based on your measurements.',
    });
  };

  const measurementFields = [
    { key: 'height' as keyof MeasurementData, label: 'Height', unit: 'cm', icon: '📏' },
    { key: 'weight' as keyof MeasurementData, label: 'Weight', unit: 'kg', icon: '⚖️' },
    { key: 'chest' as keyof MeasurementData, label: 'Chest/Bust', unit: 'cm', icon: '👕' },
    { key: 'waist' as keyof MeasurementData, label: 'Waist', unit: 'cm', icon: '🔄' },
    { key: 'hips' as keyof MeasurementData, label: 'Hips', unit: 'cm', icon: '👖' },
    { key: 'inseam' as keyof MeasurementData, label: 'Inseam', unit: 'cm', icon: '📐' },
    { key: 'shoulderWidth' as keyof MeasurementData, label: 'Shoulder Width', unit: 'cm', icon: '👔' },
    { key: 'armLength' as keyof MeasurementData, label: 'Arm Length', unit: 'cm', icon: '🦾' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="glass glow-accent">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mb-4">
            <Ruler className="w-8 h-8 text-primary-foreground" />
          </div>
          <CardTitle className="text-2xl bg-gradient-holographic bg-clip-text text-transparent">
            Body Measurements
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Enter your measurements to create a personalized 3D avatar
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Quick Options */}
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-1">
                <Label htmlFor="gender" className="text-sm font-medium">Gender</Label>
                <Select value={measurements.gender} onValueChange={(value) => handleInputChange('gender', value)}>
                  <SelectTrigger className="glass border-border/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="glass">
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex-1">
                <Label htmlFor="fit" className="text-sm font-medium">Preferred Fit</Label>
                <Select value={measurements.preferredFit} onValueChange={(value) => handleInputChange('preferredFit', value)}>
                  <SelectTrigger className="glass border-border/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="glass">
                    <SelectItem value="slim">Slim Fit</SelectItem>
                    <SelectItem value="regular">Regular Fit</SelectItem>
                    <SelectItem value="loose">Loose Fit</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Separator className="bg-border/50" />

            {/* Measurement Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {measurementFields.map((field, index) => (
                <motion.div
                  key={field.key}
                  className="space-y-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Label htmlFor={field.key} className="text-sm font-medium flex items-center gap-2">
                    <span>{field.icon}</span>
                    {field.label}
                  </Label>
                  <div className="relative">
                    <Input
                      id={field.key}
                      type="number"
                      value={measurements[field.key]}
                      onChange={(e) => handleInputChange(field.key, e.target.value)}
                      className={`glass border-border/50 pr-12 ${validationErrors[field.key] ? 'border-destructive' : ''}`}
                      placeholder={`Enter ${field.label.toLowerCase()}`}
                    />
                    <Badge variant="secondary" className="absolute right-2 top-1/2 -translate-y-1/2 bg-muted/50">
                      {field.unit}
                    </Badge>
                  </div>
                  {validationErrors[field.key] && (
                    <p className="text-xs text-destructive">{validationErrors[field.key]}</p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          <Separator className="bg-border/50" />

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="outline"
              className="flex-1 glass border-accent/50 hover:bg-accent/10"
              disabled={isProcessing}
            >
              <Camera className="w-4 h-4 mr-2" />
              Use Camera (Soon)
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={isProcessing}
              className="flex-1 bg-gradient-primary hover:opacity-90 transition-opacity"
            >
              {isProcessing ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-4 h-4 mr-2"
                  >
                    <Sparkles className="w-4 h-4" />
                  </motion.div>
                  Generating Avatar...
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Update Avatar
                </>
              )}
            </Button>
          </div>

          {/* Info Panel */}
          <motion.div
            className="holographic-border p-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <div className="glass p-4 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-gradient-accent rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-accent-foreground" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">AI-Powered Fitting</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Our advanced algorithms create a precise 3D avatar from your measurements, 
                    ensuring accurate virtual try-on experiences.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default MeasurementForm;