import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Dimensions, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const isLandscape = () => {
    const { width, height } = Dimensions.get('window');
    return width > height;
};

export default function CartScreen() {
    const [landscape, setLandscape] = useState(isLandscape());

    useEffect(() => {
        const sub = Dimensions.addEventListener('change', () => setLandscape(isLandscape()));
        return () => sub.remove();
    }, []);

    const bg = Platform.OS === 'ios' ? '#F4F1E6' : '#E8F3EA';

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: bg }]}>
            <Text style={styles.header}>Кошик</Text>
            <View style={[styles.content, { flexDirection: landscape ? 'row' : 'column' }]}>
                <View style={[styles.card, landscape && { flex: 2 }]}>
                    <Text style={styles.title}>Ваш Кошик (2)</Text>
                    <Text style={styles.item}>🍌 Банани — 59 ₴/кг</Text>
                    <Text style={styles.item}>🍅 Помідори — 89 ₴/кг</Text>
                </View>

                <View style={[styles.card, styles.side, landscape && { flex: 1 }]}>
                    <Text style={styles.title}>Промокод</Text>
                    <TextInput style={styles.input} placeholder="Промокод" />
                    <Text style={styles.total}>Разом: 148 ₴</Text>
                    <TouchableOpacity style={styles.button}>
                        <Text style={styles.buttonText}>Оформити замовлення</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { backgroundColor: '#1E2A2A', color: '#fff', textAlign: 'center', padding: 16, fontWeight: '600' },
    content: { flex: 1, padding: 14, gap: 12 },
    card: { backgroundColor: '#fff', borderRadius: 14, padding: 14 },
    side: { backgroundColor: '#E3F1E6' },
    title: { fontWeight: '700', marginBottom: 8 },
    item: { fontSize: 15, marginVertical: 6 },
    input: { backgroundColor: '#fff', borderRadius: 8, borderWidth: 1, borderColor: '#cfe3d4', padding: 8 },
    total: { fontSize: 16, fontWeight: '700', marginVertical: 12 },
    button: { backgroundColor: '#1F6B45', borderRadius: 20, padding: 12, alignItems: 'center' },
    buttonText: { color: '#fff', fontWeight: '700' },
});
