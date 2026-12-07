import React from 'react';
import { View, Text } from 'react-native';

export default function PlaceholderScreen({ title }: { title: string }) {
    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#EEF5F3' }}>
            <Text style={{ fontSize: 18 }}>{title}</Text>
        </View>
    );
}
