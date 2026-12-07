import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
    DrawerContentScrollView,
    DrawerItemList,
    DrawerItem,
    DrawerContentComponentProps,
} from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';

export default function DrawerContent(props: DrawerContentComponentProps) {
    return (
        <DrawerContentScrollView {...props}>
            <View style={styles.profile}>
                <Ionicons name="person-circle-outline" size={40} color="#4E9A8A" />
                <Text style={styles.name}>Анна Петренко</Text>
            </View>
            <DrawerItemList {...props} />
            <DrawerItem
                label="Вийти"
                icon={({ color, size }) => <Ionicons name="log-out-outline" size={size} color={color} />}
                onPress={() => props.navigation.closeDrawer()}
            />
        </DrawerContentScrollView>
    );
}

const styles = StyleSheet.create({
    profile: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 16 },
    name: { fontSize: 16, fontWeight: '600' },
});
