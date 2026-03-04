import { StyleSheet, TouchableOpacity, Text } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { ThemedTextInput } from '@/components/ThemedTextInput';
import { useEffect, useState } from 'react';
import { ThemedSafeAreaView } from '@/components/ThemedSafeAreaView';
import { Separator } from '@/components/Separator';
import { router } from 'expo-router';



export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const clearCredentials = () => {
    setUsername('');
    setPassword('');
    setConfirmPassword('');
  };

  const handleSignUp = () => {
    // TODO: If the user already exists error out to the index page, else if no user exists set the user name and password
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
          <ThemedText>Sign Up!</ThemedText>
        </ThemedView>
        <ThemedView style={styles.inputContiner}>
          <ThemedTextInput
            type='userName'
            placeholder='Username'
            placeholderTextColor={'lightgrey'}
            value={username}
            onChangeText={setUsername}
          />
          <ThemedTextInput
            type='password'
            placeholder='Password'
            placeholderTextColor={'lightgrey'}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          <ThemedTextInput
            type='password'
            placeholder='Confirm Password'
            placeholderTextColor={'lightgrey'}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
          />
        </ThemedView>
        <ThemedView style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={handleSignUp}>
            <Text style={[
              { color: '#ffffff' }
            ]}>
              Sign Up
            </Text>
          </TouchableOpacity>
        </ThemedView>
        <Separator />
        <ThemedView style={styles.returnToLogin}>
          <ThemedText>Already have an account?</ThemedText>
          <TouchableOpacity
            style={styles.link}
            onPress={() => router.replace('/')}>
            <ThemedText type='link'>Login</ThemedText>
          </TouchableOpacity>
        </ThemedView>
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
  returnToLogin: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titleContainer: {
    fontSize: 24,
    justifyContent: 'center',
    flexDirection: 'row',
    marginBottom: 25,
  },
});
