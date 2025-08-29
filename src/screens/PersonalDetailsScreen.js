import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { TextInput, Button, Title, Text } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useAuth } from '../context/AuthContext';

const PersonalDetailsScreen = ({ navigation, route }) => {
  const { phoneNumber } = route.params;
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { completeRegistration } = useAuth();
  
  const handleCompleteRegistration = async () => {
    if (!firstName || !lastName || !email) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }
    
    if (!email.includes('@')) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }
    
    setLoading(true);
    
    try {
      const userData = {
        firstName,
        lastName,
        email,
        phoneNumber,
        dateOfBirth,
      };
      
      const result = await completeRegistration(userData);
      
      if (result.success) {
        // Registration complete, user will be automatically logged in
        console.log('Registration completed successfully');
      } else {
        Alert.alert('Error', result.error || 'Registration failed');
      }
    } catch (error) {
      console.error('Registration error:', error);
      Alert.alert('Error', 'Registration failed');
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
        
        {/* Content */}
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Icon name="person" size={60} color="#2196F3" />
          </View>
          
          <Title style={styles.title}>Personal Details</Title>
          <Text style={styles.subtitle}>
            Please provide your personal information to complete your profile
          </Text>
          
          {/* Form */}
          <View style={styles.formContainer}>
            <Text style={styles.inputLabel}>First Name *</Text>
            <TextInput
              mode="outlined"
              value={firstName}
              onChangeText={setFirstName}
              placeholder="Enter your first name"
              style={styles.input}
              outlineColor="#E0E0E0"
              activeOutlineColor="#2196F3"
            />
            
            <Text style={styles.inputLabel}>Last Name *</Text>
            <TextInput
              mode="outlined"
              value={lastName}
              onChangeText={setLastName}
              placeholder="Enter your last name"
              style={styles.input}
              outlineColor="#E0E0E0"
              activeOutlineColor="#2196F3"
            />
            
            <Text style={styles.inputLabel}>Email Address *</Text>
            <TextInput
              mode="outlined"
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email address"
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.input}
              outlineColor="#E0E0E0"
              activeOutlineColor="#2196F3"
            />
            
            <Text style={styles.inputLabel}>Date of Birth (Optional)</Text>
            <TextInput
              mode="outlined"
              value={dateOfBirth}
              onChangeText={setDateOfBirth}
              placeholder="DD/MM/YYYY"
              style={styles.input}
              outlineColor="#E0E0E0"
              activeOutlineColor="#2196F3"
            />
            
            <Text style={styles.phoneInfo}>
              Phone Number: +91 {phoneNumber}
            </Text>
            
            <Button
              mode="contained"
              onPress={handleCompleteRegistration}
              loading={loading}
              disabled={loading}
              style={styles.completeButton}
              labelStyle={styles.buttonLabel}
            >
              {loading ? 'Creating Account...' : 'Complete Registration'}
            </Button>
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
  content: {
    flex: 1,
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 40,
    paddingHorizontal: 20,
  },
  formContainer: {
    width: '100%',
  },
  inputLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  input: {
    marginBottom: 24,
    backgroundColor: '#FFFFFF',
  },
  phoneInfo: {
    fontSize: 14,
    color: '#2196F3',
    fontWeight: '600',
    marginBottom: 32,
    textAlign: 'center',
  },
  completeButton: {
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
});

export default PersonalDetailsScreen;