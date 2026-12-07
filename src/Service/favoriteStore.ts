import { create } from 'zustand';

type FavoritesStore = {
    ids: number[];
    toggleFavorite: (id: number) => void;
};

export const useFavoritesStore = create<FavoritesStore>((set) => ({
    ids: [],
    toggleFavorite: (id) =>
        set((state) => ({
            ids: state.ids.includes(id) ? state.ids.filter((i) => i !== id) : [...state.ids, id],
        })),
}));
