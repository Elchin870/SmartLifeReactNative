import React, { useState } from 'react';
import { StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { TextInput, Button, Card, Title, Text } from 'react-native-paper';
import { getUserByEmailAndPassword } from '../database/db';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

export default function SignInScreen({
  setIsLoggedIn,
}: {
  setIsLoggedIn: (val: boolean) => void;
}) {
  const navigation = useNavigation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSignIn = async () => {
    if (!email || !password) {
      setError('Fill All');
      return;
    }

    const user = await getUserByEmailAndPassword(email, password);
    if (user) {
      setError('');
      await AsyncStorage.setItem('user', JSON.stringify({
        username: user.username,
        email: user.email,
      }));

      setIsLoggedIn(true);
    } else {
      setError('Email or password is incorrect');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>Login</Title>

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <TextInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            mode="outlined"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TextInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            style={styles.input}
            mode="outlined"
            secureTextEntry
          />

          <Button mode="contained" onPress={handleSignIn} style={styles.button}>
            Login
          </Button>

          <Button onPress={() => navigation.navigate('SignUp' as never)}>
            Create Account
          </Button>
        </Card.Content>
      </Card>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f6fa',
  },
  card: {
    padding: 10,
    borderRadius: 12,
  },
  title: {
    textAlign: 'center',
    fontSize: 26,
    marginBottom: 10,
    fontWeight: 'bold',
  },
  input: {
    marginBottom: 12,
  },
  button: {
    marginTop: 10,
    paddingVertical: 5,
  },
  error: {
    color: 'red',
    marginBottom: 8,
    textAlign: 'center',
  },
});
