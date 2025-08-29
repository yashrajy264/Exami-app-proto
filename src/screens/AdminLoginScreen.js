// ... existing code ...
import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { TextInput, Button, Title, Text } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useAuth } from '../context/AuthContext';

const AdminLoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  
  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter both email and password');
      return;
    }
    
    setLoading(true);
    
    try {
      const result = await login(email, password);
      
      if (result.success) {
        // Success! Navigation will be handled automatically by AppNavigator
        console.log('Login successful');
      } else {
        Alert.alert('Error', result.error || 'Invalid credentials');
      }
    } catch (error) {
      console.error('Login error:', error);
      Alert.alert('Error', 'Login failed');
    } finally {
      setLoading(false);
    }
  };
  
  const handleBack = () => {
    navigation.goBack();
  };
  
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Icon name="arrow-back" size={24} color="#666" />
          </TouchableOpacity>
        </View>
        
        {/* App Icon */}
        <View style={styles.iconContainer}>
          <View style={styles.appIcon}>
            <View style={styles.iconRow}>
              <View style={[styles.iconDot, { width: 8, height: 8, borderRadius: 4 }]} />
              <View style={[styles.iconDot, { width: 12, height: 12, borderRadius: 6 }]} />
              <View style={[styles.iconDot, { width: 6, height: 6, borderRadius: 3 }]} />
            </View>
            <View style={styles.iconRow}>
              <View style={[styles.iconDot, { width: 10, height: 10, borderRadius: 5 }]} />
              <View style={[styles.iconDot, { width: 8, height: 8, borderRadius: 4 }]} />
              <View style={[styles.iconDot, { width: 14, height: 14, borderRadius: 7 }]} />
            </View>
          </View>
        </View>
        
        {/* Welcome Text */}
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeText}>Welcome to Exami</Text>
          <Text style={styles.subtitleText}>Admin Login</Text>
        </View>
        
        {/* Login Form */}
        <View style={styles.formContainer}>
          <Title style={styles.title}>Admin Sign In</Title>
          
          <Text style={styles.inputLabel}>Email Address</Text>
          <TextInput
            mode="outlined"
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.emailInput}
            outlineColor="#E0E0E0"
            activeOutlineColor="#2196F3"
          />
          
          <Text style={styles.inputLabel}>Password</Text>
          <TextInput
            mode="outlined"
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            secureTextEntry
            style={styles.passwordInput}
            outlineColor="#E0E0E0"
            activeOutlineColor="#2196F3"
          />
          
          <Button
            mode="contained"
            onPress={handleLogin}
            loading={loading}
            disabled={loading}
            style={styles.primaryButton}
            labelStyle={styles.buttonLabel}
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </Button>
          
          {/* Demo Credentials Info */}
          <View style={styles.demoContainer}>
            <Text style={styles.demoText}>Demo Credentials:</Text>
            <Text style={styles.demoCredentials}>Email: admin@exami.com</Text>
            <Text style={styles.demoCredentials}>Password: admin123</Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginBottom: 40,
  },
  backButton: {
    padding: 8,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 60,
  },
  appIcon: {
    width: 80,
    height: 80,
    backgroundColor: '#2196F3',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2,
    width: '100%',
    justifyContent: 'space-between',
  },
  iconDot: {
    backgroundColor: '#FFFFFF',
  },
  welcomeContainer: {
    alignItems: 'center',
    marginBottom: 60,
  },
  welcomeText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 8,
  },
  subtitleText: {
    fontSize: 16,
    color: '#666',
  },
  formContainer: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 32,
    textAlign: 'left',
  },
  inputLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  emailInput: {
    marginBottom: 24,
    backgroundColor: '#FFFFFF',
  },
  passwordInput: {
    marginBottom: 32,
    backgroundColor: '#FFFFFF',
  },
  primaryButton: {
    backgroundColor: '#2196F3',
    borderRadius: 8,
    paddingVertical: 8,
    marginBottom: 24,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  demoContainer: {
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 8,
    marginTop: 24,
  },
  demoText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
  },
  demoCredentials: {
    fontSize: 14,
    color: '#666',
    fontFamily: 'monospace',
  },
});

export default AdminLoginScreen;