import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { Category } from '../Types/types';
import { BASE_URL } from '../Service/api';

export default function CategoriesScreen() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    const load = useCallback(async () => {
        setLoading(true);
        setError(false);
        try {
            const response = await fetch(`${BASE_URL}/categories`);
            if (!response.ok) throw new Error();
            setCategories(await response.json());
        } catch {
            setError(true);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        load();
    }, [load]);

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#4E9A8A" />
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.center}>
                <Text style={styles.errorText}>Не вдалося завантажити категорії</Text>
                <TouchableOpacity style={styles.retry} onPress={load}>
                    <Text style={styles.retryText}>Спробувати ще раз</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={categories}
                numColumns={2}
                keyExtractor={(item) => String(item.id)}
                columnWrapperStyle={{ gap: 12 }}
                contentContainerStyle={{ gap: 12 }}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Image source={{ uri: `${BASE_URL}${item.image}` }} style={styles.image} resizeMode="cover" />
                        <Text style={styles.title}>{item.name}</Text>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 14, backgroundColor: '#EEF5F3' },
    center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#EEF5F3', gap: 12 },
    card: { flex: 1 },
    image: { backgroundColor: '#E1E8E6', borderRadius: 12, height: 130, width: '100%' },
    title: { marginTop: 6, fontSize: 13, fontWeight: '600' },
    errorText: { fontSize: 15 },
    retry: { backgroundColor: '#4E9A8A', borderRadius: 20, paddingVertical: 10, paddingHorizontal: 18 },
    retryText: { color: '#fff', fontWeight: '700' },
});
