import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductForm from '../Components/ProductForm'
import ProductList from '../Components/ProductList'
export default function ProductsScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <ProductForm />
            <ProductList />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: '#F4F1E6' },
});
