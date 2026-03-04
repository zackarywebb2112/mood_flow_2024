import { TextInput, type TextInputProps, StyleSheet, View } from 'react-native';
import { useThemeColor } from '@/hooks/useThemeColor';
import { Ionicons } from '@expo/vector-icons';

export type ThemedTextInputProps = TextInputProps & {
  lightColor?: string;
  darkColor?: string;
  type?: 'default' | 'userName' | 'password' | 'textArea';
};

export function ThemedTextInput({
  style,
  lightColor,
  darkColor,
  type = 'default',
  ...rest
}: ThemedTextInputProps) {
  const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');
  const inputBackgroundColor = useThemeColor({ light: lightColor, dark: darkColor }, 'inputBackground');

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: inputBackgroundColor, },
      ]}>
      {type === 'userName' || type === 'password' ? (
        <Ionicons
          name={
            type === 'userName'
              ? 'person-outline'
              : type === 'password'
                ? 'key-outline'
                : 'alert-circle-outline'
          }
          size={24}
          color={color}
          style={{ marginRight: 10 }}
          {...rest}
        />
      ) : null}
      <TextInput
        style={[
          { color },
          { flexGrow: 1 },
          { marginRight: 10 },
          type === 'textArea' ? { height: 80, textAlignVertical: 'top' } : {}, // Conditional height for textArea type
        ]}
        placeholderTextColor={'lightgrey'}  // Set placeholder color
        multiline={type === 'textArea'}
        {...rest}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignContent: 'center',
    fontSize: 16,
    lineHeight: 20,
    borderWidth: 0, // Add a border for input fields
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
    // marginTop: 10

  },
});
