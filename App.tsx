import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from './src/Types/types';
import MainTabs from './src/Screens/MainTabs';
import DrawerContent from './src/Screens/DrawerContent';
import CategoriesScreen from './src/Screens/CategoriesScreen';
import ProductScreen from './src/Screens/ProductScreen';
import PlaceholderScreen from './src/Screens/PlaceHolderScreen';
import HeartButton from './src/Components/HeartButton';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Drawer = createDrawerNavigator();

function DrawerRoot() {
    return (
        <Drawer.Navigator
            drawerContent={(props) => <DrawerContent {...props} />}
            screenOptions={{
                headerTitleAlign: 'center',
                drawerActiveBackgroundColor: '#4E9A8A',
                drawerActiveTintColor: '#fff',
                drawerInactiveTintColor: '#333',
            }}
        >
            <Drawer.Screen
                name="Main"
                component={MainTabs}
                options={{
                    title: 'AURA SHOP',
                    drawerLabel: 'Головна',
                    drawerIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color} />,
                }}
            />
            <Drawer.Screen
                name="Categories"
                component={CategoriesScreen}
                options={{
                    title: 'Категорії',
                    drawerIcon: ({ color, size }) => <Ionicons name="grid-outline" size={size} color={color} />,
                }}
            />
            <Drawer.Screen
                name="Orders"
                options={{
                    title: 'Мої замовлення',
                    drawerIcon: ({ color, size }) => <Ionicons name="reader-outline" size={size} color={color} />,
                }}
            >
                {() => <PlaceholderScreen title="Мої замовлення" />}
            </Drawer.Screen>
            <Drawer.Screen
                name="Settings"
                options={{
                    title: 'Налаштування',
                    drawerIcon: ({ color, size }) => <Ionicons name="person-outline" size={size} color={color} />,
                }}
            >
                {() => <PlaceholderScreen title="Налаштування" />}
            </Drawer.Screen>
        </Drawer.Navigator>
    );
}

export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen name="Drawer" component={DrawerRoot} options={{ headerShown: false }} />
                <Stack.Screen
                    name="Product"
                    component={ProductScreen}
                    options={({ route }) => ({
                        title: '',
                        headerRight: () => <HeartButton id={route.params.product.id} />,
                    })}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
