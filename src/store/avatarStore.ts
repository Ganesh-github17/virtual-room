import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Create store with correct type
const createStore = create;

export interface AvatarCustomization {
  gender: 'male' | 'female' | 'neutral';
  skinColor: string;
  hairStyle: number;
  hairColor: string;
  facePreset: number;
  clothing: {
    top: string | null;
    bottom: string | null;
    shoes: string | null;
  };
  accessories: {
    glasses: string | null;
    necklace: string | null;
    earrings: string | null;
  };
}

interface AvatarState {
  customization: AvatarCustomization;
  updateCustomization: (updates: Partial<AvatarCustomization>) => void;
  resetCustomization: () => void;
}

const defaultCustomization: AvatarCustomization = {
  gender: 'neutral',
  skinColor: '#E1C4AC',
  hairStyle: 0,
  hairColor: '#000000',
  facePreset: 0,
  clothing: {
    top: null,
    bottom: null,
    shoes: null,
  },
  accessories: {
    glasses: null,
    necklace: null,
    earrings: null,
  },
};

export const useAvatarStore = createStore<AvatarState>()(
  persist(
    (set) => ({
      customization: defaultCustomization,
      updateCustomization: (updates) =>
        set((state: AvatarState) => ({
          customization: { ...state.customization, ...updates },
        })),
      resetCustomization: () =>
        set({ customization: defaultCustomization }),
    }),
    {
      name: 'avatar-storage',
    }
  )
);