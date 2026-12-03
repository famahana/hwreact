import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import CartScreen from './src/Screens/CartScreen';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <CartScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});