import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import CartScreen from './src/Screens/CartScreen';
import ProductsScreen from './src/Screens/ProductSreen';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      {/* <CartScreen /> */}
      <ProductsScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});