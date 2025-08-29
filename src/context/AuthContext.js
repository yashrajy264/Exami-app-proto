import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '../services/supabase';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in on app start
  useEffect(() => {
    loadStoredUser();
  }, []);

  // Load user from AsyncStorage
  const loadStoredUser = async () => {
    try {
      const storedUser = await AsyncStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Error loading stored user:', error);
    } finally {
      setLoading(false);
    }
  };

  // Send OTP to phone number (mock implementation)
  const sendOtp = async (phoneNumber) => {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock OTP sending - always return success
      console.log(`Sending OTP to ${phoneNumber}`);
      
      return { success: true, message: 'OTP sent successfully' };
    } catch (error) {
      console.error('Send OTP failed:', error);
      return { success: false, error: 'Failed to send OTP' };
    }
  };

  // Verify OTP (mock implementation)
  const verifyOtp = async (phoneNumber, otp) => {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Check if OTP is correct (123456)
      if (otp === '123456') {
        console.log(`OTP verified for ${phoneNumber}`);
        return { success: true, message: 'OTP verified successfully' };
      } else {
        return { success: false, error: 'Invalid OTP' };
      }
    } catch (error) {
      console.error('Verify OTP failed:', error);
      return { success: false, error: 'OTP verification failed' };
    }
  };

  // Complete user registration with personal details
  const completeRegistration = async (userData) => {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Create user data
      const newUser = {
        id: `user-${Date.now()}`,
        email: userData.email,
        name: `${userData.firstName} ${userData.lastName}`,
        firstName: userData.firstName,
        lastName: userData.lastName,
        phone: userData.phoneNumber,
        dateOfBirth: userData.dateOfBirth,
        userType: 'student',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      
      // Store user data locally and in state
      setUser(newUser);
      await AsyncStorage.setItem('user', JSON.stringify(newUser));
      
      return { success: true, data: { user: newUser } };
    } catch (error) {
      console.error('Registration failed:', error);
      return { success: false, error: 'Registration failed' };
    }
  };

  // Admin login with email and password
  const login = async (email, password) => {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Simple admin credentials check
      if (email === 'admin@exami.com' && password === 'admin123') {
        // Create mock user data (skip Supabase for now)
        const userData = {
          id: 'admin-001',
          email: email,
          name: 'Admin User',
          userType: 'admin',
          program: 'Administrator',
          student_id: 'ADMIN001',
          phone: null,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };
        
        // Store user data locally and in state
        setUser(userData);
        await AsyncStorage.setItem('user', JSON.stringify(userData));
        
        return { success: true, data: { user: userData } };
      } else {
        return { success: false, error: 'Invalid email or password' };
      }
    } catch (error) {
      console.error('Login failed:', error);
      return { success: false, error: 'Login failed' };
    }
  };

  // Logout function
  const logout = async () => {
    try {
      setUser(null);
      await AsyncStorage.removeItem('user');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  // Update user profile in Supabase
  const updateProfile = async (updates) => {
    try {
      if (!user) return { success: false, error: 'No user logged in' };

      // Mock update for now
      const updatedUser = {
        ...user,
        ...updates,
        updated_at: new Date().toISOString()
      };

      // Update local state and storage
      setUser(updatedUser);
      await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
      
      return { success: true, data: updatedUser };
    } catch (error) {
      console.error('Update profile failed:', error);
      return { success: false, error: 'Update failed' };
    }
  };

  const value = {
    user,
    loading,
    login,
    logout,
    updateProfile,
    sendOtp,
    verifyOtp,
    completeRegistration
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};