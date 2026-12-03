import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function BagScreen() {
    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.item}>👟 Minimalist Sneakers - Size 9 — $160.00</Text>
                <Text style={styles.item}>🧥 Denim Jacket - M — $110.00</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.label}>Shipping Address</Text>
                <Text>Eliza Reed, 45 Bright St, NYC</Text>
                <Text style={[styles.label, { marginTop: 10 }]}>Payment Method</Text>
                <Text>Visa **** 7890</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.label}>Order Summary</Text>
                <Text>Subtotal: $270.00</Text>
                <Text>Shipping: $15.00</Text>
                <Text>Tax: $13.50</Text>
                <Text style={styles.total}>Total: $298.50</Text>
            </View>

            <TouchableOpacity style={styles.btn}>
                <Text style={styles.btnText}>PLACE ORDER - $298.50</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, gap: 12, backgroundColor: '#EEF5F3' },
    card: { backgroundColor: '#fff', borderRadius: 12, padding: 14, gap: 4 },
    item: { fontSize: 14, marginVertical: 4 },
    label: { fontWeight: '700' },
    total: { fontWeight: '800', marginTop: 6 },
    btn: { backgroundColor: '#4E9A8A', borderRadius: 24, padding: 14, alignItems: 'center' },
    btnText: { color: '#fff', fontWeight: '700' },
});
