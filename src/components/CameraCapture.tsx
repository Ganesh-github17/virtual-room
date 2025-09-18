import { useRef, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as bodyPix from '@tensorflow-models/body-pix';
import '@tensorflow/tfjs';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface BodyMeasurements {
  height: number;
  shoulder: number;
  chest: number;
  waist: number;
  hips: number;
}

export function CameraCapture({
  onMeasurementsComplete,
}: {
  onMeasurementsComplete: (measurements: BodyMeasurements) => void;
}) {
  const { t } = useTranslation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [imageData, setImageData] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
        tracks.forEach(track => track.stop());
      }
    };
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 640, height: 480 } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCapturing(true);
      }
    } catch (err) {
      console.error('Error accessing camera:', err);
    }
  };

  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        context.drawImage(videoRef.current, 0, 0, 640, 480);
        const imageData = canvasRef.current.toDataURL('image/jpeg');
        setImageData(imageData);
        setIsCapturing(false);
        processMeasurements();
      }
    }
  };

  const processMeasurements = async () => {
    setIsProcessing(true);
    try {
      // Load BodyPix model
      const net = await bodyPix.load();
      
      if (canvasRef.current) {
        // Get segmentation
        const segmentation = await net.segmentPerson(canvasRef.current);
        
        // Calculate measurements based on segmentation
        // This is a simplified example - in production you'd need more sophisticated measurement calculation
        const measurements: BodyMeasurements = {
          height: calculateHeight(segmentation),
          shoulder: calculateShoulder(segmentation),
          chest: calculateChest(segmentation),
          waist: calculateWaist(segmentation),
          hips: calculateHips(segmentation),
        };

        onMeasurementsComplete(measurements);
      }
    } catch (err) {
      console.error('Error processing measurements:', err);
    } finally {
      setIsProcessing(false);
    }
  };

  // Placeholder measurement calculation functions
  const calculateHeight = (segmentation: bodyPix.PersonSegmentation) => {
    // Implementation would use segmentation data to calculate height
    return 170;
  };

  const calculateShoulder = (segmentation: bodyPix.PersonSegmentation) => {
    return 40;
  };

  const calculateChest = (segmentation: bodyPix.PersonSegmentation) => {
    return 90;
  };

  const calculateWaist = (segmentation: bodyPix.PersonSegmentation) => {
    return 80;
  };

  const calculateHips = (segmentation: bodyPix.PersonSegmentation) => {
    return 95;
  };

  return (
    <Card className="p-4">
      <div className="space-y-4">
        <div className="relative aspect-video bg-black/10 rounded-lg overflow-hidden">
          {isCapturing && (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />
          )}
          {imageData && (
            <img
              src={imageData}
              alt="Captured"
              className="w-full h-full object-cover"
            />
          )}
          <canvas
            ref={canvasRef}
            width={640}
            height={480}
            className="hidden"
          />
        </div>

        <div className="flex justify-center space-x-4">
          {!isCapturing && !imageData && (
            <Button onClick={startCamera}>
              {t('avatar.camera.startCapture')}
            </Button>
          )}
          {isCapturing && (
            <Button onClick={captureImage}>
              {t('avatar.camera.takePhoto')}
            </Button>
          )}
          {imageData && !isProcessing && (
            <Button onClick={() => {
              setImageData(null);
              startCamera();
            }}>
              {t('avatar.camera.retake')}
            </Button>
          )}
        </div>

        {isProcessing && (
          <div className="text-center text-muted-foreground">
            {t('avatar.camera.processing')}
          </div>
        )}
      </div>
    </Card>
  );
}