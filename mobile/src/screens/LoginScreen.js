import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { getApiBaseUrl, saveApiBaseUrl } from '../services/api';

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('oliver@student.test');
  const [password, setPassword] = useState('password');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [showServerConfig, setShowServerConfig] = useState(false);
  const [serverUrl, setServerUrl] = useState('');

  useEffect(() => {
    getApiBaseUrl().then(setServerUrl);
  }, []);

  const handleSaveServer = async () => {
    if (!serverUrl.trim().startsWith('http')) {
      Alert.alert('Invalid URL', 'Example: http://192.168.8.35:8000/api');
      return;
    }
    const saved = await saveApiBaseUrl(serverUrl);
    setServerUrl(saved);
    setShowServerConfig(false);
    Alert.alert('Server Updated', `API URL set to:\n${saved}`);
  };

  const handleLogin = async () => {
    setErrorMsg('');
    if (!email.trim() || !password) {
      setErrorMsg('Please enter both email and password.');
      return;
    }

    setLoading(true);
    try {
      await login(email.trim(), password);
    } catch (err) {
      const firstValidation = err.errors ? Object.values(err.errors).flat()[0] : null;
      setErrorMsg(firstValidation || err.message || 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <View style={styles.logoCircle}>
            <Ionicons name="school" size={40} color="#ffffff" />
          </View>
          <Text style={styles.title}>StudentSync</Text>
          <Text style={styles.subtitle}>Student Portal &amp; Subject Tracker</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Sign In</Text>

          {errorMsg ? (
            <View style={styles.errorBox}>
              <Ionicons name="alert-circle" size={18} color="#b91c1c" />
              <Text style={styles.errorText}>{errorMsg}</Text>
            </View>
          ) : null}

          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="oliver@student.test"
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="Enter password"
            secureTextEntry
          />

          <TouchableOpacity
            style={[styles.primaryBtn, loading && styles.disabledBtn]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={styles.primaryBtnText}>Sign In</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.linkBtn}
            onPress={() => navigation.navigate('Register')}
          >
            <Text style={styles.linkText}>No account yet? Create one</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.serverToggle}
          onPress={() => setShowServerConfig((prev) => !prev)}
        >
          <Ionicons name="server-outline" size={16} color="#4f46e5" />
          <Text style={styles.serverToggleText}>
            {showServerConfig ? 'Hide Server URL' : 'Change Laravel API URL'}
          </Text>
        </TouchableOpacity>

        {showServerConfig ? (
          <View style={styles.serverCard}>
            <Text style={styles.label}>Laravel API Base URL</Text>
            <TextInput
              style={styles.input}
              value={serverUrl}
              onChangeText={setServerUrl}
              placeholder="http://192.168.8.35:8000/api"
              autoCapitalize="none"
              autoCorrect={false}
            />
            <TouchableOpacity style={styles.secondaryBtn} onPress={handleSaveServer}>
              <Text style={styles.secondaryBtnText}>Save API URL</Text>
            </TouchableOpacity>
          </View>
        ) : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#eef2ff' },
  container: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  header: { alignItems: 'center', marginBottom: 24 },
  logoCircle: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: '#4f46e5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  title: { fontSize: 28, fontWeight: 'bold', color: '#312e81' },
  subtitle: { fontSize: 14, color: '#6b7280', marginTop: 4 },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#c7d2fe',
    elevation: 2,
  },
  cardTitle: { fontSize: 20, fontWeight: 'bold', color: '#1f2937', marginBottom: 14 },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#fee2e2',
    padding: 10,
    borderRadius: 10,
    marginBottom: 14,
  },
  errorText: { color: '#b91c1c', fontSize: 13, flex: 1 },
  label: { fontSize: 13, fontWeight: '600', color: '#374151', marginBottom: 6, marginTop: 8 },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 15,
    backgroundColor: '#f9fafb',
  },
  primaryBtn: {
    backgroundColor: '#4f46e5',
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 18,
  },
  disabledBtn: { opacity: 0.7 },
  primaryBtnText: { color: '#ffffff', fontWeight: 'bold', fontSize: 16 },
  linkBtn: { marginTop: 14, alignItems: 'center' },
  linkText: { color: '#4f46e5', fontWeight: '600', fontSize: 14 },
  serverToggle: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: 18,
  },
  serverToggleText: { color: '#4f46e5', fontSize: 13, fontWeight: '600' },
  serverCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#c7d2fe',
  },
  secondaryBtn: {
    backgroundColor: '#312e81',
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  secondaryBtnText: { color: '#ffffff', fontWeight: '600' },
});
