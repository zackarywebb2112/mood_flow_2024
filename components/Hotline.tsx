import { View, Text, type ViewProps, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeColor } from '@/hooks/useThemeColor';
import { ThemedText } from './ThemedText';
import { useState } from 'react';

export type HotlineProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
  type?: 'default';
  name?: string;
  description?: string;
  phoneNumber?: string;
  phoneDescription?: string;
};

export function Hotline({
  style,
  lightColor,
  darkColor,
  type = 'default',
  name,
  description,
  phoneNumber,
  phoneDescription,
  ...otherProps
}: HotlineProps) {
  const containerBackground = useThemeColor({ light: lightColor, dark: darkColor }, 'inputBackground');
  const iconColor = useThemeColor({ light: lightColor, dark: darkColor }, 'text');
  const [status, setStatus] = useState('closed');

  const toggleStatus = () => {
    setStatus((prevStatus) => (prevStatus === 'open' ? 'closed' : 'open'));
  };

  const openDial = (phoneNumber: string) => {
    Linking.openURL(`tel:${phoneNumber}`);
  };

  return (
    <TouchableOpacity onPress={toggleStatus}>
      <View
        style={[
          { backgroundColor: containerBackground },
          styles.default,
          style,
        ]}
        {...otherProps}
      >
        {/* Display the name and toggle icon */}
        <View style={styles.name}>
          <ThemedText>{name}</ThemedText>
          <Ionicons
            name={status === 'open' ? 'chevron-up-outline' : 'chevron-down-outline'}
            size={20}
            color={iconColor}
          />
        </View>

        {/* Show description and phone number only when status is open */}
        {status === 'open' && (
          <View>
            {description && (
              <ThemedText style={styles.description}>
                {description}
              </ThemedText>
            )}
            {phoneNumber && (
              <TouchableOpacity style={styles.phoneLink} onPress={() => openDial(phoneNumber)}>
                <ThemedText type="link">{phoneDescription}</ThemedText>
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  default: {
    flex: 1,
    padding: 15,
    borderRadius: 5,
    marginBottom: 25,
  },
  name: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  description: {
    marginTop: 10,
    fontSize: 14,
    color: 'gray',
  },
  phoneLink: {
    alignSelf: 'flex-start',
  },
});
