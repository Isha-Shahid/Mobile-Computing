import React, { useState, useContext, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { AuthContext } from './AuthContext';

export default function LoginScreen() {
  const { login } = useContext(AuthContext);

  // Hard-coded demo credentials
  const DEMO_USERS = [
    { id: '1', name: 'Community Member', username: 'user1', password: '1234' },
    { id: '2', name: 'Service Provider', username: 'provider', password: '1234' },
  ];

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // Clear inputs when screen loads
  useEffect(() => {
    setUsername('');
    setPassword('');
  }, []);

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert('Error', 'Please enter both username and password.');
      return;
    }

    setLoading(true);

    const success = await login(username, password);
    setLoading(false);

    if (!success) {
      Alert.alert(
        'Login Failed',
        'Invalid credentials. Please use demo accounts below.'
      );
    }
    // success case handled automatically by auth state
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.inner}>
        <Text style={styles.title}>Community Services</Text>
        <Text style={styles.subtitle}>Welcome back, neighbor!</Text>

        <TextInput
          placeholder="Username"
          placeholderTextColor="#999"
          style={styles.input}
          autoCapitalize="none"
          value={username}
          onChangeText={setUsername}
        />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#999"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={[styles.btn, loading && { opacity: 0.7 }]}
          onPress={handleLogin}
          disabled={loading}
        >
          <Text style={styles.btnText}>
            {loading ? 'Logging in...' : 'Login'}
          </Text>
        </TouchableOpacity>

        <View style={styles.demoBox}>
          <Text style={styles.demoTitle}>Demo Credentials</Text>

          {DEMO_USERS.map(user => (
            <View key={user.id} style={styles.demoRow}>
              <Text style={styles.demoLabel}>{user.name.split(' ')[0]}:</Text>
              <Text style={styles.demoValue}>{user.username}</Text>
              <Text style={styles.demoLabel}>Pass:</Text>
              <Text style={styles.demoValue}>{user.password}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  inner: { flexGrow: 1, padding: 30, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 32, fontWeight: 'bold', textAlign: 'center', color: 'midnightblue' },
  subtitle: { fontSize: 16, textAlign: 'center', color: '#666', marginBottom: 30, marginTop: 5 },
  input: { width: '100%', backgroundColor: '#f8f9fa', borderWidth: 1, borderColor: '#e9ecef', padding: 15, marginVertical: 10, borderRadius: 12, fontSize: 16, color: '#333' },
  btn: { backgroundColor: 'midnightblue', padding: 18, borderRadius: 12, marginTop: 20, alignItems: 'center', width: '100%' },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
  demoBox: { marginTop: 40, padding: 20, backgroundColor: '#f1f3f5', borderRadius: 15, width: '100%' },
  demoTitle: { fontWeight: 'bold', marginBottom: 10, color: '#495057', textAlign: 'center' },
  demoRow: { flexDirection: 'row', justifyContent: 'center', marginBottom: 5, flexWrap: 'wrap' },
  demoLabel: { color: '#6c757d', marginRight: 5, fontSize: 13 },
  demoValue: { fontWeight: '600', color: '#212529', marginRight: 15, fontSize: 13 },
});
