import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useProductStore } from '../Service/ProductStore';

export default function ProductForm() {
    const addProduct = useProductStore((state) => state.addProduct);
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');

    const handleAdd = () => {
        const numPrice = Number(price.replace(',', '.'));
        if (!title.trim() || isNaN(numPrice)) return;

        addProduct({ id: Date.now(), title: title.trim(), price: numPrice });
        setTitle('');
        setPrice('');
    };

    return (
        <View style={styles.form}>
            <TextInput
                style={styles.input}
                placeholder="Назва продукту"
                value={title}
                onChangeText={setTitle}
            />
            <TextInput
                style={styles.input}
                placeholder="Ціна"
                value={price}
                onChangeText={setPrice}
                keyboardType="numeric"
            />
            <TouchableOpacity style={styles.button} onPress={handleAdd}>
                <Text style={styles.buttonText}>Додати продукт</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    form: { gap: 8, marginBottom: 16 },
    input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, backgroundColor: '#fff' },
    button: { backgroundColor: '#1F6B45', borderRadius: 8, padding: 12, alignItems: 'center' },
    buttonText: { color: '#fff', fontWeight: '700' },
});
