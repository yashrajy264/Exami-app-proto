import React from 'react';
import { View, StyleSheet, ScrollView, Image, Dimensions } from 'react-native';
import { Card, Title, Paragraph, Avatar, Button, Badge, Surface, IconButton } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../context/AuthContext';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
  const { user } = useAuth();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Welcome Header */}
      <View style={styles.welcomeHeader}>
        <View>
          <Paragraph style={styles.welcomeText}>Welcome back,</Paragraph>
          <Title style={styles.userName}>{user?.name || 'John Doe'}</Title>
        </View>
        <IconButton icon="bell-outline" size={24} onPress={() => console.log('Notifications')} />
      </View>

      {/* Student ID Card */}
      <Surface style={styles.idCardSurface} elevation={8}>
        <LinearGradient
          colors={['#667eea', '#764ba2']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.idCardGradient}
        >
          <View style={styles.idCardContent}>
            <View style={styles.idHeader}>
              <Title style={styles.idTitle}>Student ID</Title>
              <Badge style={styles.activeBadge}>Active</Badge>
            </View>
            
            <View style={styles.idDetails}>
              <Avatar.Image 
                size={90} 
                source={{ uri: 'https://randomuser.me/api/portraits/men/32.jpg' }} 
                style={styles.avatar}
              />
              <View style={styles.studentInfo}>
                <View style={styles.infoRow}>
                  <Paragraph style={styles.infoLabel}>Name</Paragraph>
                  <Paragraph style={styles.infoValue}>{user?.name || 'John Doe'}</Paragraph>
                </View>
                
                <View style={styles.infoRow}>
                  <Paragraph style={styles.infoLabel}>Student ID</Paragraph>
                  <Paragraph style={styles.infoValue}>{user?.id || '12345678'}</Paragraph>
                </View>
                
                <View style={styles.infoRow}>
                  <Paragraph style={styles.infoLabel}>Program</Paragraph>
                  <Paragraph style={styles.infoValue}>{user?.program || 'Computer Science'}</Paragraph>
                </View>
                
                <View style={styles.infoRow}>
                  <Paragraph style={styles.infoLabel}>Valid until</Paragraph>
                  <Paragraph style={styles.infoValue}>{user?.validUntil || '2025'}</Paragraph>
                </View>
              </View>
            </View>
            
            <View style={styles.barcodeContainer}>
              <Image 
                source={require('../../assets/icon.png')}
                style={styles.barcode}
                resizeMode="contain"
              />
            </View>
          </View>
        </LinearGradient>
      </Surface>
      
      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <Surface style={styles.actionCard} elevation={2}>
          <IconButton icon="calendar" size={28} iconColor="#667eea" />
          <Paragraph style={styles.actionText}>Calendar</Paragraph>
        </Surface>
        <Surface style={styles.actionCard} elevation={2}>
          <IconButton icon="magnify" size={28} iconColor="#667eea" />
          <Paragraph style={styles.actionText}>Search</Paragraph>
        </Surface>
        <Surface style={styles.actionCard} elevation={2}>
          <IconButton icon="file-document" size={28} iconColor="#667eea" />
          <Paragraph style={styles.actionText}>Applications</Paragraph>
        </Surface>
        <Surface style={styles.actionCard} elevation={2}>
          <IconButton icon="account" size={28} iconColor="#667eea" />
          <Paragraph style={styles.actionText}>Profile</Paragraph>
        </Surface>
      </View>
      
      {/* Upcoming Exams */}
      <View style={styles.sectionHeader}>
        <Title style={styles.sectionTitle}>Upcoming Exams</Title>
        <Button 
          mode="text" 
          compact 
          textColor="#667eea"
          onPress={() => console.log('View all')}
        >
          View All
        </Button>
      </View>
      
      <Surface style={styles.examCard} elevation={4}>
        <View style={styles.examCardContent}>
          <View style={styles.examHeader}>
            <View>
              <Title style={styles.examTitle}>Advanced Mathematics</Title>
              <Paragraph style={styles.examSubject}>MATH 301</Paragraph>
            </View>
            <Badge style={styles.urgentBadge}>In 3 days</Badge>
          </View>
          
          <View style={styles.examDetails}>
            <View style={styles.examDetailRow}>
              <IconButton icon="calendar" size={16} style={styles.detailIcon} />
              <Paragraph style={styles.detailText}>June 15, 2023</Paragraph>
            </View>
            <View style={styles.examDetailRow}>
              <IconButton icon="clock" size={16} style={styles.detailIcon} />
              <Paragraph style={styles.detailText}>10:00 AM - 12:00 PM</Paragraph>
            </View>
            <View style={styles.examDetailRow}>
              <IconButton icon="map-marker" size={16} style={styles.detailIcon} />
              <Paragraph style={styles.detailText}>Hall A</Paragraph>
            </View>
          </View>
          
          <Button 
            mode="contained" 
            style={styles.examButton}
            buttonColor="#667eea"
            onPress={() => console.log('View details')}
          >
            View Details
          </Button>
        </View>
      </Surface>
      
      <Surface style={styles.examCard} elevation={4}>
        <View style={styles.examCardContent}>
          <View style={styles.examHeader}>
            <View>
              <Title style={styles.examTitle}>Data Structures</Title>
              <Paragraph style={styles.examSubject}>CS 202</Paragraph>
            </View>
            <Badge style={styles.normalBadge}>In 6 days</Badge>
          </View>
          
          <View style={styles.examDetails}>
            <View style={styles.examDetailRow}>
              <IconButton icon="calendar" size={16} style={styles.detailIcon} />
              <Paragraph style={styles.detailText}>June 18, 2023</Paragraph>
            </View>
            <View style={styles.examDetailRow}>
              <IconButton icon="clock" size={16} style={styles.detailIcon} />
              <Paragraph style={styles.detailText}>2:00 PM - 4:00 PM</Paragraph>
            </View>
            <View style={styles.examDetailRow}>
              <IconButton icon="map-marker" size={16} style={styles.detailIcon} />
              <Paragraph style={styles.detailText}>Lab 3</Paragraph>
            </View>
          </View>
          
          <Button 
            mode="contained" 
            style={styles.examButton}
            buttonColor="#667eea"
            onPress={() => console.log('View details')}
          >
            View Details
          </Button>
        </View>
      </Surface>

      {/* Recent Notifications */}
      <View style={styles.sectionHeader}>
        <Title style={styles.sectionTitle}>Recent Updates</Title>
      </View>
      
      <Surface style={styles.notificationCard} elevation={2}>
        <View style={styles.notificationContent}>
          <IconButton icon="information" size={20} iconColor="#667eea" style={styles.notificationIcon} />
          <View style={styles.notificationText}>
            <Paragraph style={styles.notificationTitle}>Exam Schedule Updated</Paragraph>
            <Paragraph style={styles.notificationSubtitle}>Mathematics exam moved to Hall B</Paragraph>
            <Paragraph style={styles.notificationTime}>2 hours ago</Paragraph>
          </View>
        </View>
      </Surface>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  welcomeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  welcomeText: {
    fontSize: 16,
    color: '#6c757d',
    marginBottom: 4,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#212529',
  },
  idCardSurface: {
    marginHorizontal: 20,
    marginVertical: 15,
    borderRadius: 20,
    overflow: 'hidden',
  },
  idCardGradient: {
    borderRadius: 20,
  },
  idCardContent: {
    padding: 20,
  },
  idHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  idTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  activeBadge: {
    backgroundColor: '#28a745',
    color: '#ffffff',
  },
  idDetails: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  avatar: {
    marginRight: 20,
    borderWidth: 3,
    borderColor: '#ffffff',
  },
  studentInfo: {
    flex: 1,
  },
  infoRow: {
    marginBottom: 12,
  },
  infoLabel: {
    color: '#e9ecef',
    fontSize: 12,
    marginBottom: 2,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  infoValue: {
    fontWeight: '600',
    fontSize: 16,
    color: '#ffffff',
  },
  barcodeContainer: {
    alignItems: 'center',
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.3)',
  },
  barcode: {
    width: '80%',
    height: 50,
    tintColor: '#ffffff',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginVertical: 20,
  },
  actionCard: {
    width: (width - 60) / 4,
    alignItems: 'center',
    paddingVertical: 15,
    borderRadius: 12,
    backgroundColor: '#ffffff',
  },
  actionText: {
    fontSize: 12,
    color: '#495057',
    marginTop: 5,
    textAlign: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 10,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#212529',
  },
  examCard: {
    marginHorizontal: 20,
    marginBottom: 15,
    borderRadius: 16,
    backgroundColor: '#ffffff',
  },
  examCardContent: {
    padding: 20,
  },
  examHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  examTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#212529',
    marginBottom: 4,
  },
  examSubject: {
    fontSize: 14,
    color: '#6c757d',
  },
  urgentBadge: {
    backgroundColor: '#dc3545',
    color: '#ffffff',
  },
  normalBadge: {
    backgroundColor: '#ffc107',
    color: '#212529',
  },
  examDetails: {
    marginBottom: 20,
  },
  examDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailIcon: {
    margin: 0,
    marginRight: 8,
  },
  detailText: {
    fontSize: 14,
    color: '#495057',
  },
  examButton: {
    borderRadius: 8,
  },
  notificationCard: {
    marginHorizontal: 20,
    marginBottom: 15,
    borderRadius: 12,
    backgroundColor: '#ffffff',
  },
  notificationContent: {
    flexDirection: 'row',
    padding: 16,
    alignItems: 'flex-start',
  },
  notificationIcon: {
    margin: 0,
    marginRight: 12,
  },
  notificationText: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212529',
    marginBottom: 4,
  },
  notificationSubtitle: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 8,
  },
  notificationTime: {
    fontSize: 12,
    color: '#adb5bd',
  },
});

export default HomeScreen;