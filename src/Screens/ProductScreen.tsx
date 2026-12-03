import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../Types/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Product'>;

const SIZES = [7, 8, 9, 10, 11];
const COLORS = ['#DDD', '#FFF', '#AAA', '#333'];

export default function ProductScreen({ navigation, route }: Props) {
    const { product } = route.params;
    const [size, setSize] = useState(8);
    const [color, setColor] = useState(COLORS[0]);

    return (
        <View style={styles.container}>
            <View style={styles.image}>
                <Text style={{ fontSize: 110 }}>{product.emoji}</Text>
            </View>

            <Text style={styles.title}>{product.title.toUpperCase()}</Text>
            <Text style={styles.price}>${product.price}.00</Text>

            <Text style={styles.label}>Size</Text>
            <View style={styles.row}>
                {SIZES.map((s) => (
                    <TouchableOpacity
                        key={s}
                        style={[styles.size, size === s && styles.active]}
                        onPress={() => setSize(s)}
                    >
                        <Text style={size === s && { color: '#fff' }}>{s}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Text style={styles.label}>Color</Text>
            <View style={styles.row}>
                {COLORS.map((c) => (
                    <TouchableOpacity
                        key={c}
                        style={[styles.color, { backgroundColor: c }, color === c && styles.colorActive]}
                        onPress={() => setColor(c)}
                    />
                ))}
            </View>

            <View style={[styles.row, { marginTop: 24 }]}>
                <TouchableOpacity style={[styles.btn, styles.btnFilled]} onPress={() => navigation.navigate('Bag')}>
                    <Text style={{ color: '#fff', fontWeight: '700' }}>ADD TO BAG</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.btn, styles.btnOutline]} onPress={() => navigation.navigate('Bag')}>
                    <Text style={{ color: '#4E9A8A', fontWeight: '700' }}>BUY NOW</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: '#EEF5F3' },
    image: { backgroundColor: '#E1E8E6', borderRadius: 12, height: 220, alignItems: 'center', justifyContent: 'center' },
    title: { fontSize: 20, fontWeight: '800', marginTop: 16 },
    price: { fontSize: 20, fontWeight: '700', color: '#4E9A8A', marginVertical: 4 },
    label: { fontWeight: '700', marginTop: 14, marginBottom: 6 },
    row: { flexDirection: 'row', gap: 10 },
    size: { width: 38, height: 38, borderRadius: 6, borderWidth: 1, borderColor: '#ccc', alignItems: 'center', justifyContent: 'center' },
    active: { backgroundColor: '#4E9A8A', borderColor: '#4E9A8A' },
    color: { width: 34, height: 34, borderRadius: 17, borderWidth: 1, borderColor: '#ccc' },
    colorActive: { borderWidth: 3, borderColor: '#4E9A8A' },
    btn: { flex: 1, borderRadius: 24, padding: 14, alignItems: 'center' },
    btnFilled: { backgroundColor: '#4E9A8A' },
    btnOutline: { borderWidth: 2, borderColor: '#4E9A8A' },
});
