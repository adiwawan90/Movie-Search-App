import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface RecentSearchesStore {
  recentSearches: string[];
  addSearch: (query: string) => void;
  clearSearches: () => void;
}

const useRecentSearchesStore = create<RecentSearchesStore>()(
  persist(
    (set) => ({
      recentSearches: [],
      addSearch: (query) =>
        set((state) => {
          const normalizedQuery = query.trim().toLowerCase();
          if (!normalizedQuery) {
            return state;
          }

          const filtreredSearches = state.recentSearches.filter(
            (search) => search.toLowerCase() !== normalizedQuery
          );
          const updateSearches = [normalizedQuery, ...filtreredSearches].slice(0, 5);
          return { recentSearches: updateSearches };
        }),
      clearSearches: () => set({ recentSearches: [] }),
    }), {
    name: 'recent-searches',
    storage: createJSONStorage(() => AsyncStorage),
  }
  )
);

export default useRecentSearchesStore;