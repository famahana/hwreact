import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from './HomeScreen';
import LikeScreen from './LikeScreen';
import PlaceholderScreen from './PlaceHolderScreen';

const Tab = createBottomTabNavigator();

type IconName = React.ComponentProps<typeof Ionicons>['name'];

const ICONS: Record<string, [IconName, IconName]> = {
    Home: ['home', 'home-outline'],
    Search: ['search', 'search-outline'],
    Like: ['heart', 'heart-outline'],
    Bag: ['bag', 'bag-outline'],
    Profile: ['person', 'person-outline'],
};

export default function MainTabs() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarActiveTintColor: '#4E9A8A',
                tabBarShowLabel: false,
                tabBarIcon: ({ focused, color, size }) => (
                    <Ionicons name={ICONS[route.name][focused ? 0 : 1]} size={size} color={color} />
                ),
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Search">{() => <PlaceholderScreen title="Search" />}</Tab.Screen>
            <Tab.Screen name="Like" component={LikeScreen} />
            <Tab.Screen name="Bag">{() => <PlaceholderScreen title="Bag" />}</Tab.Screen>
            <Tab.Screen name="Profile">{() => <PlaceholderScreen title="Profile" />}</Tab.Screen>
        </Tab.Navigator>
    );
}
