import React from 'react';
import { FlatList, View, StyleSheet } from 'react-native';
import { PRODUCTS } from '../Types/types';
import ProductCard from '../Components/ProductCard';

export default function HomeScreen() {
    return (
        <View style={styles.container}>
            <FlatList
                data={PRODUCTS}
                numColumns={2}
                keyExtractor={(item) => String(item.id)}
                columnWrapperStyle={{ gap: 12 }}
                contentContainerStyle={{ gap: 12 }}
                renderItem={({ item }) => <ProductCard product={item} />}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 14, backgroundColor: '#EEF5F3' },
});
