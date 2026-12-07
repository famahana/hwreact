import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFavoritesStore } from '../Service/favoriteStore';

export default function HeartButton({ id, size = 22 }: { id: number; size?: number }) {
    const liked = useFavoritesStore((s) => s.ids.includes(id));
    const toggle = useFavoritesStore((s) => s.toggleFavorite);

    return (
        <TouchableOpacity onPress={() => toggle(id)} hitSlop={8}>
            <Ionicons
                name={liked ? 'heart' : 'heart-outline'}
                size={size}
                color={liked ? '#E0455B' : '#333'}
            />
        </TouchableOpacity>
    );
}
