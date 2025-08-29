import React, { useState, useRef, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Alert, TextInput as RNTextInput } from 'react-native';
import { Button, Title, Text } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useAuth } from '../context/AuthContext';

const OtpVerificationScreen = ({ navigation, route }) => {
  const { phoneNumber } = route.params;
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  
  const { verifyOtp, sendOtp } = useAuth();
  const otpRefs = useRef([]);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          setCanResend(true);
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => clearInterval(interval);
  }, []);
  
  const handleOtpChange = (value, index) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    
    // Auto-focus next input
    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
    
    // Auto-verify when all digits are entered
    if (newOtp.every(digit => digit !== '') && newOtp.join('') === '123456') {
      handleVerifyOtp(newOtp.join(''));
    }
  };
  
  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };
  
  const handleVerifyOtp = async (otpCode = null) => {
    const otpToVerify = otpCode || otp.join('');
    
    if (otpToVerify.length !== 6) {
      Alert.alert('Error', 'Please enter the complete OTP');
      return;
    }
    
    if (otpToVerify !== '123456') {
      Alert.alert('Error', 'Invalid OTP. Please enter 123456');
      return;
    }
    
    setLoading(true);
    
    try {
      const result = await verifyOtp(phoneNumber, otpToVerify);
      
      if (result.success) {
        navigation.navigate('PersonalDetails', { phoneNumber });
      } else {
        Alert.alert('Error', result.error || 'Invalid OTP');
      }
    } catch (error) {
      console.error('Verify OTP error:', error);
      Alert.alert('Error', 'OTP verification failed');
    } finally {
      setLoading(false);
    }
  };
  
  const handleResendOtp = async () => {
    if (!canResend) return;
    
    setLoading(true);
    setCanResend(false);
    setTimer(30);
    
    try {
      const result = await sendOtp(phoneNumber);
      
      if (result.success) {
        Alert.alert('Success', 'OTP sent successfully');
        // Restart timer
        const interval = setInterval(() => {
          setTimer((prev) => {
            if (prev <= 1) {
              setCanResend(true);
              clearInterval(interval);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      } else {
        Alert.alert('Error', result.error || 'Failed to resend OTP');
        setCanResend(true);
      }
    } catch (error) {
      console.error('Resend OTP error:', error);
      Alert.alert('Error', 'Failed to resend OTP');
      setCanResend(true);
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
            <Icon name="sms" size={60} color="#2196F3" />
          </View>
          
          <Title style={styles.title}>Verify Phone Number</Title>
          
          <Text style={styles.subtitle}>
            We've sent a verification code to
          </Text>
          <Text style={styles.phoneText}>+91 {phoneNumber}</Text>
          
          {/* OTP Input */}
          <View style={styles.otpContainer}>
            {otp.map((digit, index) => (
              <RNTextInput
                key={index}
                ref={(ref) => (otpRefs.current[index] = ref)}
                style={styles.otpInput}
                value={digit}
                onChangeText={(value) => handleOtpChange(value, index)}
                onKeyPress={(e) => handleKeyPress(e, index)}
                keyboardType="numeric"
                maxLength={1}
                textAlign="center"
              />
            ))}
          </View>
          
          {/* Demo OTP Info */}
          <View style={styles.demoContainer}>
            <Text style={styles.demoText}>Demo OTP: 123456</Text>
          </View>
          
          <Button
            mode="contained"
            onPress={() => handleVerifyOtp()}
            loading={loading}
            disabled={loading}
            style={styles.verifyButton}
            labelStyle={styles.buttonLabel}
          >
            {loading ? 'Verifying...' : 'Verify OTP'}
          </Button>
          
          {/* Resend OTP */}
          <View style={styles.resendContainer}>
            <Text style={styles.resendText}>Didn't receive the code? </Text>
            <TouchableOpacity onPress={handleResendOtp} disabled={!canResend}>
              <Text style={[styles.resendLink, { opacity: canResend ? 1 : 0.5 }]}>
                {canResend ? 'Resend OTP' : `Resend in ${timer}s`}
              </Text>
            </TouchableOpacity>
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
    marginBottom: 8,
  },
  phoneText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2196F3',
    marginBottom: 40,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    width: '100%',
    maxWidth: 300,
  },
  otpInput: {
    width: 45,
    height: 50,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  demoContainer: {
    backgroundColor: '#F8F9FA',
    padding: 12,
    borderRadius: 8,
    marginBottom: 32,
  },
  demoText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    textAlign: 'center',
  },
  verifyButton: {
    backgroundColor: '#2196F3',
    borderRadius: 8,
    paddingVertical: 8,
    marginBottom: 24,
    width: '100%',
    maxWidth: 300,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  resendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  resendText: {
    fontSize: 14,
    color: '#666',
  },
  resendLink: {
    fontSize: 14,
    color: '#2196F3',
    fontWeight: '600',
  },
});

export default OtpVerificationScreen;