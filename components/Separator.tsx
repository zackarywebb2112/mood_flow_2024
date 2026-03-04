import { View, type ViewProps, StyleSheet } from 'react-native';

import { useThemeColor } from '@/hooks/useThemeColor';

export type SeparatorProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
  type?: 'default';
};

export function Separator({
  style,
  lightColor,
  darkColor,
  type = 'default',
  ...rest
}: SeparatorProps) {
  const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');

  return (
    <View
      style={{
        borderBottomColor: color,
        borderBottomWidth: StyleSheet.hairlineWidth,
        marginBottom: 25,
      }}
      {...rest}
    />
  );
}
