import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { TextInput, Button, Title, Text } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useAuth } from '../context/AuthContext';

const SignupScreen = ({ navigation }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { sendOtp } = useAuth();
  
  const handleSendOtp = async () => {
    if (!phoneNumber) {
      Alert.alert('Error', 'Please enter your phone number');
      return;
    }
    
    if (phoneNumber.length < 10) {
      Alert.alert('Error', 'Please enter a valid phone number');
      return;
    }
    
    setLoading(true);
    
    try {
      const result = await sendOtp(phoneNumber);
      
      if (result.success) {
        navigation.navigate('OtpVerification', { phoneNumber });
      } else {
        Alert.alert('Error', result.error || 'Failed to send OTP');
      }
    } catch (error) {
      console.error('Send OTP error:', error);
      Alert.alert('Error', 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };
  
  const handleAdminLogin = () => {
    navigation.navigate('AdminLogin');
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
          <Text style={styles.subtitleText}>Create your account</Text>
        </View>
        
        {/* Signup Form */}
        <View style={styles.formContainer}>
          <Title style={styles.title}>Sign Up</Title>
          
          <Text style={styles.inputLabel}>Phone Number</Text>
          <TextInput
            mode="outlined"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            placeholder="Enter your phone number"
            keyboardType="phone-pad"
            style={styles.phoneInput}
            outlineColor="#E0E0E0"
            activeOutlineColor="#2196F3"
            left={<TextInput.Affix text="+91 " />}
          />
          
          <Button
            mode="contained"
            onPress={handleSendOtp}
            loading={loading}
            disabled={loading}
            style={styles.primaryButton}
            labelStyle={styles.buttonLabel}
          >
            {loading ? 'Sending OTP...' : 'Send OTP'}
          </Button>
          
          {/* Admin Login Button */}
          <Button
            mode="outlined"
            onPress={handleAdminLogin}
            style={styles.adminButton}
            labelStyle={styles.adminButtonLabel}
          >
            Admin Login
          </Button>
          
          {/* Terms and Conditions */}
          <View style={styles.termsContainer}>
            <Text style={styles.termsText}>
              By continuing, you agree to our Terms of Service and Privacy Policy
            </Text>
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
  phoneInput: {
    marginBottom: 32,
    backgroundColor: '#FFFFFF',
  },
  primaryButton: {
    backgroundColor: '#2196F3',
    borderRadius: 8,
    paddingVertical: 8,
    marginBottom: 16,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  adminButton: {
    borderColor: '#2196F3',
    borderRadius: 8,
    paddingVertical: 8,
    marginBottom: 24,
  },
  adminButtonLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2196F3',
  },
  termsContainer: {
    marginTop: 24,
  },
  termsText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    lineHeight: 18,
  },
});

export default SignupScreen;