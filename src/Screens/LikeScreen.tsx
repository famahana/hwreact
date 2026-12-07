import React from 'react';
import { FlatList, View, Text, StyleSheet } from 'react-native';
import { PRODUCTS } from '../Types/types';
import { useFavoritesStore } from '../Service/favoriteStore';
import ProductCard from '../Components/ProductCard';

export default function LikeScreen() {
    const ids = useFavoritesStore((s) => s.ids);
    const favorites = PRODUCTS.filter((p) => ids.includes(p.id));

    return (
        <View style={styles.container}>
            <FlatList
                data={favorites}
                numColumns={2}
                keyExtractor={(item) => String(item.id)}
                columnWrapperStyle={{ gap: 12 }}
                contentContainerStyle={{ gap: 12 }}
                ListEmptyComponent={<Text style={styles.empty}>Улюблених товарів поки немає</Text>}
                renderItem={({ item }) => <ProductCard product={item} />}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 14, backgroundColor: '#EEF5F3' },
    empty: { textAlign: 'center', color: '#888', marginTop: 40 },
});
