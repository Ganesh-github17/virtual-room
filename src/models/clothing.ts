export interface Garment {
  id: string
  name: string
  type: 'casual' | 'formal' | 'traditional'
  category: 'top' | 'bottom' | 'full'
  imageUrl: string
  modelUrl: string
  price: number
  size: string[]
  color: string[]
  material: string
}

export interface ClothingCatalog {
  casual: Garment[]
  formal: Garment[]
  traditional: Garment[]
}

// Sample catalog data
export const clothingCatalog: ClothingCatalog = {
  casual: [
    {
      id: 'c1',
      name: 'Basic T-Shirt',
      type: 'casual',
      category: 'top',
      imageUrl: '/images/catalog/casual/t-shirt.jpg',
      modelUrl: '/models/casual/t-shirt.glb',
      price: 29.99,
      size: ['S', 'M', 'L', 'XL'],
      color: ['white', 'black', 'navy'],
      material: 'Cotton'
    },
    // Add more casual items
  ],
  formal: [
    {
      id: 'f1',
      name: 'Business Suit',
      type: 'formal',
      category: 'full',
      imageUrl: '/images/catalog/formal/suit.jpg',
      modelUrl: '/models/formal/suit.glb',
      price: 299.99,
      size: ['S', 'M', 'L', 'XL'],
      color: ['black', 'navy', 'grey'],
      material: 'Wool Blend'
    },
    // Add more formal items
  ],
  traditional: [
    {
      id: 't1',
      name: 'Traditional Dress',
      type: 'traditional',
      category: 'full',
      imageUrl: '/images/catalog/traditional/dress.jpg',
      modelUrl: '/models/traditional/dress.glb',
      price: 199.99,
      size: ['S', 'M', 'L', 'XL'],
      color: ['red', 'blue', 'green'],
      material: 'Silk'
    },
    // Add more traditional items
  ]
}