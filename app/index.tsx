import { StyleSheet, TouchableOpacity, Text, Alert } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { ThemedTextInput } from '@/components/ThemedTextInput';
import { useEffect, useState } from 'react';
import { router } from 'expo-router';
import { Separator } from '@/components/Separator';
import { ThemedSafeAreaView } from '@/components/ThemedSafeAreaView';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const clearCredentials = () => {
    setUsername('');
    setPassword('');
  };

  const handleLogin = () => {
    if (username === 'User' && password === 'Password') {
      router.push('/(tabs)');
    } else {
      Alert.alert('Login Failed', 'Invalid username or password');
    }
  };

  useEffect(() => {
    clearCredentials();
  }, []);

  return (
    <ThemedSafeAreaView>
      <ThemedView type='loginContainer'>
        <ThemedView style={styles.titleContainer}>
          <ThemedText type="title">Mood Flow</ThemedText>
        </ThemedView>
        <ThemedView style={styles.greatingContainer}>
          <ThemedText>Welcome!</ThemedText>
        </ThemedView>
        <ThemedView style={styles.inputContiner}>
          <ThemedTextInput
            type='userName'
            placeholder='Username'
            placeholderTextColor={'lightgrey'}
            value={username}
            onChangeText={setUsername}
          >
          </ThemedTextInput>
          <ThemedTextInput
            type='password'
            placeholder='Password'
            placeholderTextColor={'lightgrey'}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          >
          </ThemedTextInput>
        </ThemedView>
        <ThemedView style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={[
              { color: '#ffffff' }
            ]}>
              Login
            </Text>
          </TouchableOpacity>
        </ThemedView>
        <Separator />
        <TouchableOpacity
          style={styles.link}
          onPress={() => router.push('/sign_up')}>
          <ThemedText type='link'>Sign Up</ThemedText>
        </TouchableOpacity>
      </ThemedView>
    </ThemedSafeAreaView>
  );
}

const styles = StyleSheet.create({
  button: {
    color: '#ffffff',
    backgroundColor: '#0085FF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0,
    borderRadius: 5,
    padding: 10,
  },
  buttonContainer: {
    justifyContent: 'center',
    alignContent: 'center',
    flexDirection: 'column',
    marginBottom: 25,
  },
  greatingContainer: {
    fontSize: 20,
    justifyContent: 'center',
    flexDirection: 'row',
    marginBottom: 25,
  },
  inputContiner: {
    fontSize: 20,
    justifyContent: 'center',
    flexDirection: 'column',
  },
  link: {
    alignSelf: 'flex-start',
  },
  titleContainer: {
    fontSize: 24,
    justifyContent: 'center',
    flexDirection: 'row',
    marginBottom: 25,
  },
});
