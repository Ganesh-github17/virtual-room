import * as tf from '@tensorflow/tfjs';
import * as bodyPix from '@tensorflow-models/body-pix';
import '@tensorflow/tfjs-backend-webgl';

export interface GarmentMask {
  segmentation: number[][];
  bounds: {
    top: number;
    left: number;
    bottom: number;
    right: number;
  };
}

export interface ProcessedGarment {
  warped: tf.Tensor3D;
  mask: GarmentMask;
  category: string;
}

class GarmentProcessingService {
  private segmentationModel: bodyPix.BodyPix | null = null;
  private warpingModel: tf.GraphModel | null = null;
  private blendingModel: tf.GraphModel | null = null;

  async initialize() {
    try {
      // Initialize BodyPix for segmentation
      this.segmentationModel = await bodyPix.load({
        architecture: 'ResNet50',
        outputStride: 16,
        multiplier: 1,
        quantBytes: 4
      });

      // Load warping model (would be your custom model in production)
      this.warpingModel = await tf.loadGraphModel('/models/warping-model/model.json');

      // Load blending model
      this.blendingModel = await tf.loadGraphModel('/models/blending-model/model.json');

      console.log('All models loaded successfully');
    } catch (error) {
      console.error('Error initializing models:', error);
      throw error;
    }
  }

  async segmentGarment(imageData: ImageData): Promise<GarmentMask> {
    if (!this.segmentationModel) {
      throw new Error('Segmentation model not initialized');
    }

    const segmentation = await this.segmentationModel.segmentPerson(imageData, {
      flipHorizontal: false,
      internalResolution: 'high',
      segmentationThreshold: 0.7,
    });

    // Process segmentation mask
    const mask = segmentation.data;
    const width = segmentation.width;
    const height = segmentation.height;
    
    // Convert to 2D array
    const maskArray = Array.from({ length: height }, (_, i) =>
      Array.from({ length: width }, (_, j) => mask[i * width + j])
    );

    // Calculate bounds
    let top = height, left = width, bottom = 0, right = 0;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (mask[y * width + x] === 1) {
          top = Math.min(top, y);
          left = Math.min(left, x);
          bottom = Math.max(bottom, y);
          right = Math.max(right, x);
        }
      }
    }

    return {
      segmentation: maskArray,
      bounds: { top, left, bottom, right }
    };
  }

  async warpGarment(
    garmentImage: tf.Tensor3D,
    bodyPose: tf.Tensor3D,
    garmentMask: GarmentMask
  ): Promise<tf.Tensor3D> {
    if (!this.warpingModel) {
      throw new Error('Warping model not initialized');
    }

    // Prepare input tensors
    const garmentTensor = tf.tidy(() => {
      return tf.image.resizeBilinear(garmentImage, [256, 192])
        .expandDims(0)
        .toFloat()
        .div(255);
    });

    const poseTensor = tf.tidy(() => {
      return tf.image.resizeBilinear(bodyPose, [256, 192])
        .expandDims(0)
        .toFloat();
    });

    // Run warping model
    const warped = await tf.tidy(() => {
      const result = this.warpingModel!.execute({
        garment: garmentTensor,
        pose: poseTensor,
        mask: tf.tensor(garmentMask.segmentation).expandDims(0)
      }) as tf.Tensor4D;
      
      return result.squeeze(0);
    });

    garmentTensor.dispose();
    poseTensor.dispose();

    return warped;
  }

  async blendGarments(
    baseImage: tf.Tensor3D,
    warpedGarments: ProcessedGarment[]
  ): Promise<tf.Tensor3D> {
    if (!this.blendingModel) {
      throw new Error('Blending model not initialized');
    }

    // Sort garments by dressing order
    const orderedGarments = this.sortByDressingOrder(warpedGarments);

    // Initialize result with base image
    let result = baseImage;

    // Process each garment in order
    for (const garment of orderedGarments) {
      result = await tf.tidy(() => {
        const blended = this.blendingModel!.execute({
          base: result.expandDims(0),
          garment: garment.warped.expandDims(0),
          mask: tf.tensor(garment.mask.segmentation).expandDims(0)
        }) as tf.Tensor4D;
        
        return blended.squeeze(0);
      });
    }

    return result;
  }

  private sortByDressingOrder(garments: ProcessedGarment[]): ProcessedGarment[] {
    const order = ['underwear', 'shirt', 'pants', 'dress', 'jacket'];
    return garments.sort((a, b) => 
      order.indexOf(a.category) - order.indexOf(b.category)
    );
  }

  dispose() {
    // Cleanup
    if (this.warpingModel) {
      this.warpingModel.dispose();
    }
    if (this.blendingModel) {
      this.blendingModel.dispose();
    }
  }
}

export const garmentProcessor = new GarmentProcessingService();