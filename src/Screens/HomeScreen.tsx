import React from 'react';
import { FlatList, Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, PRODUCTS } from '../Types/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.bagBtn} onPress={() => navigation.navigate('Bag')}>
                <Text style={styles.bagText}>🛍 Кошик</Text>
            </TouchableOpacity>

            <FlatList
                data={PRODUCTS}
                numColumns={2}
                keyExtractor={(item) => String(item.id)}
                columnWrapperStyle={{ gap: 12 }}
                contentContainerStyle={{ gap: 12 }}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.card}
                        onPress={() => navigation.navigate('Product', { product: item })}
                    >
                        <View style={styles.image}>
                            <Text style={{ fontSize: 56 }}>{item.emoji}</Text>
                        </View>
                        <Text style={styles.title}>{item.title}</Text>
                        <Text style={styles.price}>${item.price}</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 14, backgroundColor: '#EEF5F3' },
    bagBtn: { alignSelf: 'flex-end', marginBottom: 12 },
    bagText: { fontWeight: '600', color: '#4E9A8A' },
    card: { flex: 1 },
    image: { backgroundColor: '#E1E8E6', borderRadius: 12, height: 130, alignItems: 'center', justifyContent: 'center' },
    title: { marginTop: 6, fontSize: 13, fontWeight: '600' },
    price: { fontSize: 13, fontWeight: '700' },
});
