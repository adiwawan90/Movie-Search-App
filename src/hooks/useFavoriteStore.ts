import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface FavoriteStore {
  favoriteIds: number[];
  addFavorite: (movieId: number) => void;
  removeFavorite: (movieId: number) => void;
  clearFavorites: () => void;
  isFavorite: (movieId: number) => boolean;
}

const useFavoriteStore = create<FavoriteStore>()(
  persist(
    (set, get) => ({
      favoriteIds: [],
      addFavorite: (movieId) =>
        set((state) => ({
          favoriteIds: [...state.favoriteIds, movieId],
        })),
      removeFavorite: (movieId) =>
        set((state) => ({
          favoriteIds: state.favoriteIds.filter((id) => id !== movieId),
        })),
      clearFavorites: () => set({ favoriteIds: [] }),
      isFavorite: (movieId) => get().favoriteIds.includes(movieId),
    }),
    {
      name: 'favorite-movies', // Name of the storage key
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export default useFavoriteStore;