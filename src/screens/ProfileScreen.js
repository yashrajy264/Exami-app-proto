import React from 'react';
import { View, StyleSheet, ScrollView, Image, Alert } from 'react-native';
import { Avatar, Title, Text, List, Button, Divider } from 'react-native-paper';
import { useAuth } from '../context/AuthContext';

const ProfileScreen = () => {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      const result = await logout();
      if (!result.success) {
        Alert.alert('Error', 'Failed to logout');
      }
    } catch (error) {
      console.error('Logout error', error);
      Alert.alert('Error', 'An unexpected error occurred');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Avatar.Image 
          size={100} 
          source={{ uri: 'https://randomuser.me/api/portraits/men/32.jpg' }} 
          style={styles.avatar}
        />
        <Title style={styles.name}>{user?.name || 'User'}</Title>
        <Text style={styles.email}>{user?.email || 'email@example.com'}</Text>
        <Button mode="outlined" style={styles.editButton}>Edit Profile</Button>
      </View>
      
      <Divider />
      
      <List.Section>
        <List.Subheader>Personal Information</List.Subheader>
        <List.Item 
          title="Student ID" 
          description={user?.id || 'Not Available'}
          left={props => <List.Icon {...props} icon="card-account-details" />}
        />
        <List.Item 
          title="Program" 
          description={user?.program || 'Not Set'}
          left={props => <List.Icon {...props} icon="school" />}
        />
        <List.Item 
          title="Year" 
          description={user?.year || 'Not Set'}
          left={props => <List.Icon {...props} icon="calendar" />}
        />
      </List.Section>
      
      <Divider />
      
      <List.Section>
        <List.Subheader>Settings</List.Subheader>
        <List.Item 
          title="Notifications" 
          left={props => <List.Icon {...props} icon="bell" />}
          right={props => <List.Icon {...props} icon="chevron-right" />}
        />
        <List.Item 
          title="Privacy" 
          left={props => <List.Icon {...props} icon="shield-account" />}
          right={props => <List.Icon {...props} icon="chevron-right" />}
        />
        <List.Item 
          title="Help & Support" 
          left={props => <List.Icon {...props} icon="help-circle" />}
          right={props => <List.Icon {...props} icon="chevron-right" />}
        />
        <List.Item 
          title="About" 
          left={props => <List.Icon {...props} icon="information" />}
          right={props => <List.Icon {...props} icon="chevron-right" />}
        />
      </List.Section>
      
      <Button 
        mode="contained" 
        style={styles.logoutButton}
        onPress={handleLogout}
      >
        Logout
      </Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  avatar: {
    marginBottom: 10,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  email: {
    color: '#666',
    marginBottom: 15,
  },
  editButton: {
    marginTop: 10,
  },
  logoutButton: {
    margin: 16,
    backgroundColor: '#6200EE',
  },
});

export default ProfileScreen;