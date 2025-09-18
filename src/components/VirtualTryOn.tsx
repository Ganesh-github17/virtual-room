import { useEffect, useRef, useState } from 'react';
import * as tf from '@tensorflow/tfjs';
import styles from './VirtualTryOn.module.css';
import { garmentProcessor, ProcessedGarment } from '../services/garmentProcessing';

interface VirtualTryOnProps {
  avatarImage: string;
  garmentImages: Array<{
    url: string;
    category: string;
  }>;
  onProcessingComplete?: (result: string) => void;
  onError?: (error: Error) => void;
}

export const VirtualTryOn: React.FC<VirtualTryOnProps> = ({
  avatarImage,
  garmentImages,
  onProcessingComplete,
  onError
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const processImages = async () => {
      try {
        setIsProcessing(true);

        // Initialize garment processor if needed
        await garmentProcessor.initialize();

        // Load avatar image as tensor
        const avatarTensor = await loadImageAsTensor(avatarImage);

        // Process each garment
        const processedGarments: ProcessedGarment[] = [];
        for (const garment of garmentImages) {
          // Load garment image
          const garmentTensor = await loadImageAsTensor(garment.url);

          // Get garment mask
          const garmentImageData = await tensorToImageData(garmentTensor);
          const mask = await garmentProcessor.segmentGarment(garmentImageData);

          // Warp garment to avatar pose
          const warped = await garmentProcessor.warpGarment(
            garmentTensor,
            avatarTensor,
            mask
          );

          processedGarments.push({
            warped,
            mask,
            category: garment.category
          });

          // Clean up intermediate tensors
          garmentTensor.dispose();
        }

        // Blend all garments onto avatar
        const result = await garmentProcessor.blendGarments(avatarTensor, processedGarments);

        // Convert result to canvas
        await tensorToCanvas(result, canvasRef.current!);

        // Convert canvas to data URL for output
        const dataUrl = canvasRef.current!.toDataURL('image/png');
        onProcessingComplete?.(dataUrl);

        // Clean up
        avatarTensor.dispose();
        processedGarments.forEach(g => g.warped.dispose());
        result.dispose();

      } catch (error) {
        console.error('Error in virtual try-on:', error);
        onError?.(error as Error);
      } finally {
        setIsProcessing(false);
      }
    };

    if (avatarImage && garmentImages.length > 0) {
      processImages();
    }

    return () => {
      // Clean up any remaining tensors
      tf.disposeVariables();
    };
  }, [avatarImage, garmentImages, onProcessingComplete, onError]);

  return (
    <div className={styles.virtualTryOn}>
      {isProcessing && <div className={styles.processingOverlay}>Processing...</div>}
      <canvas 
        ref={canvasRef}
        style={{ display: isProcessing ? 'none' : 'block' }}
      />
    </div>
  );
};

// Helper functions
async function loadImageAsTensor(url: string): Promise<tf.Tensor3D> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const tensor = tf.browser.fromPixels(img);
      resolve(tensor as tf.Tensor3D);
    };
    img.onerror = reject;
    img.src = url;
  });
}

async function tensorToImageData(tensor: tf.Tensor3D): Promise<ImageData> {
  // Ensure tensor is uint8 RGBA
  const [height, width, channels] = tensor.shape;
  const rgba = await tf.tidy(() => {
    const t = channels === 4 ? tensor : tf.concat([tensor, tf.ones([height, width, 1]).mul(255)], 2);
    return t.toInt();
  }).data();

  const imageData = new ImageData(width, height);
  for (let i = 0; i < width * height * 4; i++) {
    imageData.data[i] = rgba[i] as unknown as number;
  }
  return imageData;
}

async function tensorToCanvas(tensor: tf.Tensor3D, canvas: HTMLCanvasElement) {
  const [height, width] = tensor.shape;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  const imageData = await tensorToImageData(tensor);
  ctx.putImageData(imageData, 0, 0);
}