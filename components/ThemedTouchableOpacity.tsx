import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View, ViewStyle, TextStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeColor } from '@/hooks/useThemeColor';

export type ThemedTouchableOpacityProps = {
  lightColor?: string;
  darkColor?: string;
  type?: 'default' | 'primary' | 'secondary'; // Add types for different button types
  icon?: string; // Optional icon name for Ionicons
  title?: string; // Button label
  onPress?: () => void;
  style?: ViewStyle;
  textStyle?: TextStyle;
};

export function ThemedTouchableOpacity({
  lightColor,
  darkColor,
  type = 'default',
  icon,
  title,
  onPress,
  style,
  textStyle,
}: ThemedTouchableOpacityProps) {
  // Get the colors based on the current theme
  const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');
  const backgroundColor = useThemeColor({ light: lightColor, dark: darkColor }, 'inputBackground');
  const buttonBackgroundColor = useThemeColor({ light: lightColor, dark: darkColor }, 'inputBackground');

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.container, { backgroundColor: buttonBackgroundColor }, style]}>
      <View style={styles.content}>
        {/* Optional icon */}
        {icon && (
          <Ionicons
            name={icon}
            size={24}
            color={color}
            style={{ marginRight: title ? 8 : 0 }} // Space out the icon if a title exists
          />
        )}

        {/* Optional title */}
        {title && <Text style={[styles.text, { color }, textStyle]}>{title}</Text>}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 5,
    paddingVertical: 25,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    fontSize: 16,
    lineHeight: 20,
  },
});
