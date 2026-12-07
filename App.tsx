import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from './src/Types/types';
import HomeScreen from './src/Screens/HomeScreen';
import LikeScreen from './src/Screens/LikeScreen';
import ProductScreen from './src/Screens/ProductScreen';
import PlaceholderScreen from './src/Screens/PlaceHolderScreen';
import HeartButton from './src/Components/HeartButton';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

type IconName = React.ComponentProps<typeof Ionicons>['name'];

const ICONS: Record<string, [IconName, IconName]> = {
  Home: ['home', 'home-outline'],
  Search: ['search', 'search-outline'],
  Like: ['heart', 'heart-outline'],
  Bag: ['bag', 'bag-outline'],
  Profile: ['person', 'person-outline'],
};

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: '#4E9A8A',
        tabBarShowLabel: false,
        tabBarIcon: ({ focused, color, size }) => (
          <Ionicons name={ICONS[route.name][focused ? 0 : 1]} size={size} color={color} />
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'AURA SHOP' }} />
      <Tab.Screen name="Search">{() => <PlaceholderScreen title="Search" />}</Tab.Screen>
      <Tab.Screen name="Like" component={LikeScreen} options={{ title: 'Улюблені' }} />
      <Tab.Screen name="Bag">{() => <PlaceholderScreen title="Bag" />}</Tab.Screen>
      <Tab.Screen name="Profile">{() => <PlaceholderScreen title="Profile" />}</Tab.Screen>
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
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
