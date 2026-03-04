// BigBottomButton.tsx
import React from 'react';
import { StyleSheet, TouchableOpacity, Text, ViewStyle, GestureResponderEvent } from 'react-native';

interface BigBottomButtonProps {
    title: string;
    color?: string;
    onPress: (event: GestureResponderEvent) => void;
    style?: ViewStyle;
}

const BigBottomButton: React.FC<BigBottomButtonProps> = ({ title, color = 'white', onPress, style }) => {
    return (
        <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
            <Text style={[styles.buttonText, { color }]}>{title}</Text>
        </TouchableOpacity>
    );
};

export default BigBottomButton;

const styles = StyleSheet.create({
    button: {
        position: 'absolute',
        marginBottom: 10,
        bottom: 10,
        left: 16,
        right: 16,
        height: 50,
        backgroundColor: '#0084FF',
        borderRadius: 5,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        fontSize: 18,
        fontWeight: 'bold',
    },
});
