import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Measurements {
  height: number;
  weight: number;
  chest: number;
  waist: number;
  hips: number;
  inseam: number;
  shoulder: number;
  sleeve: number;
  neckSize: number;
}

export interface MeasurementsState {
  measurements: Measurements;
  savedOutfits: string[];
  wishlist: string[];
  favorites: string[];
  setMeasurements: (measurements: Partial<Measurements>) => void;
  addToSavedOutfits: (outfitId: string) => void;
  removeFromSavedOutfits: (outfitId: string) => void;
  addToWishlist: (itemId: string) => void;
  removeFromWishlist: (itemId: string) => void;
  toggleFavorite: (itemId: string) => void;
}

const defaultMeasurements: Measurements = {
  height: 170,
  weight: 70,
  chest: 90,
  waist: 80,
  hips: 95,
  inseam: 75,
  shoulder: 45,
  sleeve: 60,
  neckSize: 38,
};

export const useMeasurementsStore = create<MeasurementsState>()(
  persist(
    (set) => ({
      measurements: defaultMeasurements,
      savedOutfits: [],
      wishlist: [],
      favorites: [],
      setMeasurements: (measurements) =>
        set((state) => ({
          measurements: { ...state.measurements, ...measurements },
        })),
      addToSavedOutfits: (outfitId) =>
        set((state) => ({
          savedOutfits: [...state.savedOutfits, outfitId],
        })),
      removeFromSavedOutfits: (outfitId) =>
        set((state) => ({
          savedOutfits: state.savedOutfits.filter((id) => id !== outfitId),
        })),
      addToWishlist: (itemId) =>
        set((state) => ({
          wishlist: [...state.wishlist, itemId],
        })),
      removeFromWishlist: (itemId) =>
        set((state) => ({
          wishlist: state.wishlist.filter((id) => id !== itemId),
        })),
      toggleFavorite: (itemId) =>
        set((state) => ({
          favorites: state.favorites.includes(itemId)
            ? state.favorites.filter((id) => id !== itemId)
            : [...state.favorites, itemId],
        })),
    }),
    {
      name: 'measurements-storage',
    }
  )
);