import { View, type ViewProps, StyleSheet } from 'react-native';

import { useThemeColor } from '@/hooks/useThemeColor';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
  type?: 'default' | 'header' | 'journalEntry' | 'loginContainer' | 'pageContainer' | 'picker';
};

export function ThemedView({
  style,
  lightColor,
  darkColor,
  type = 'default',
  ...otherProps
}: ThemedViewProps) {
  const backgroundColor = useThemeColor({ light: lightColor, dark: darkColor }, 'background');
  const containerBackground = useThemeColor({ light: lightColor, dark: darkColor }, 'inputBackground');

  return (
    <View style={[
      { backgroundColor: 
        type === 'journalEntry' || type === 'picker' ? containerBackground : backgroundColor 
      },
      styles.default,
      type === 'header' ? styles.header : undefined,
      type === 'journalEntry' ? styles.journalEntry : undefined,
      type === 'loginContainer' ? styles.loginContainer : undefined,
      type === 'pageContainer' ? styles.pageContainer : undefined,
      type === 'picker' ? styles.picker : undefined,
      style,
    ]}
      {...otherProps}
    />
  );
}

const styles = StyleSheet.create({
  default: {
    
    marginBottom: 10,
  },
  header: {
    flexDirection: 'row',
    paddingHorizontal: 25,
    paddingTop: 25,
    marginBottom: 25,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  journalEntry: {
    flex: 1,
    padding: 15,
    borderRadius: 5,
    height: 77,
    marginBottom: 5,
  },
  loginContainer: {
    flex: 1,
    justifyContent: 'center',
    alignContent: 'center',
    paddingHorizontal: 35,
  },
  pageContainer: {
    flex: 1,
    alignContent: 'center',
    paddingHorizontal: 25,
  },
  picker: {
    flexDirection: 'row',
    alignContent: 'center',
    fontSize: 16,
    lineHeight: 20,
    borderWidth: 0, // Add a border for input fields
    padding: 10,
    // marginBottom: 10,
    justifyContent: 'center',
    // margin: 10,
    // backgroundColor: '#fff',
    borderColor: '#ccc',
    borderRadius: 5,
  }
});
