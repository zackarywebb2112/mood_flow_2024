import { type ViewProps, ScrollView, StyleSheet } from 'react-native';

import { useThemeColor } from '@/hooks/useThemeColor';

export type ThemedScrollViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedScrollView({ style, lightColor, darkColor, ...otherProps }: ThemedScrollViewProps) {
  const backgroundColor = useThemeColor({ light: lightColor, dark: darkColor }, 'background');

  return <ScrollView style={[{ backgroundColor }, styles.content]} {...otherProps} />;
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingTop: 25,
    paddingHorizontal: 25,
    paddingTop: 25,
  }
});
