import { Text, type TextProps, StyleSheet, View } from 'react-native';

import { useThemeColor } from '@/hooks/useThemeColor';

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
};

export function UserImage({
  style,
  lightColor,
  darkColor,
  ...rest
}: ThemedTextProps) {
  const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');

  return (
    <View
      style={[
        styles.default
      ]}
      {...rest}>
      <Text
        style={[
          { color: 'white' },
          styles.name,
        ]}
        {...rest}>
        MC
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  default: {
    backgroundColor: '#FF6161',
    justifyContent: 'center',
    alignItems: 'center',
    height: 50,
    width: 50,
    borderRadius: 100,
  },
  name: {
    fontWeight: 'bold',
  },
});
