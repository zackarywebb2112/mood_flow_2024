import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import LoginScreen from '../../app/index'
import { Alert } from 'react-native';
import { router } from 'expo-router';

jest.mock('expo-router', () => ({
  router: {
    push: jest.fn(),
  },
}));

jest.spyOn(Alert, 'alert');

describe('LoginScreen', () => {
  it('logs in successfully with correct credentials', async () => {
    const { getByPlaceholderText, getByText } = render(<LoginScreen />);

    fireEvent.changeText(getByPlaceholderText('Username'), 'User');
    fireEvent.changeText(getByPlaceholderText('Password'), 'Password');

    fireEvent.press(getByText('Login'));

    await waitFor(() => {
      expect(router.push).toHaveBeenCalledWith('/(tabs)');
    });
  });

  it('shows an error alert when login fails with incorrect credentials', async () => {
    const { getByPlaceholderText, getByText } = render(<LoginScreen />);

    fireEvent.changeText(getByPlaceholderText('Username'), 'WrongUser');
    fireEvent.changeText(getByPlaceholderText('Password'), 'WrongPassword');

    fireEvent.press(getByText('Login'));

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Login Failed', 'Invalid username or password');
    });
  });
});
