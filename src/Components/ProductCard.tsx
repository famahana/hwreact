import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Product, RootStackParamList } from '../Types/types';
import HeartButton from './HeartButton';

export default function ProductCard({ product }: { product: Product }) {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    return (
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Product', { product })}>
            <View style={styles.image}>
                <Text style={{ fontSize: 56 }}>{product.emoji}</Text>
                <View style={styles.heart}>
                    <HeartButton id={product.id} />
                </View>
            </View>
            <Text style={styles.title}>{product.title}</Text>
            <Text style={styles.price}>${product.price}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: { flex: 1 },
    image: { backgroundColor: '#E1E8E6', borderRadius: 12, height: 130, alignItems: 'center', justifyContent: 'center' },
    heart: { position: 'absolute', top: 8, right: 8 },
    title: { marginTop: 6, fontSize: 13, fontWeight: '600' },
    price: { fontSize: 13, fontWeight: '700' },
});
