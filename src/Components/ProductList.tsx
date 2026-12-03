import React from 'react';
import { FlatList, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useProductStore } from "../Service/ProductStore";

export default function ProductList() {
    const products = useProductStore((state) => state.products);
    const removeProduct = useProductStore((state) => state.removeProduct);

    return (
        <FlatList
            data={products}
            keyExtractor={(item) => String(item.id)}
            ListEmptyComponent={<Text style={styles.empty}>Продуктів поки немає</Text>}
            renderItem={({ item }) => (
                <View style={styles.row}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.title}>{item.title}</Text>
                        <Text style={styles.price}>{item.price} ₴</Text>
                    </View>
                    <TouchableOpacity style={styles.delete} onPress={() => removeProduct(item.id)}>
                        <Text style={styles.deleteText}>Видалити</Text>
                    </TouchableOpacity>
                </View>
            )}
        />
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff',
        borderRadius: 8, padding: 12, marginBottom: 8,
    },
    title: { fontSize: 16, fontWeight: '600' },
    price: { color: '#555', marginTop: 2 },
    delete: { backgroundColor: '#D9534F', borderRadius: 6, paddingVertical: 8, paddingHorizontal: 12 },
    deleteText: { color: '#fff', fontWeight: '600' },
    empty: { textAlign: 'center', color: '#888', marginTop: 20 },
});
