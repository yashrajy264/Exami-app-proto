import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { TabView, TabBar } from 'react-native-tab-view';
import { Card, Title, Paragraph, List, Button, Chip, Divider, Text } from 'react-native-paper';

// Mock data
const applications = {
  applied: [
    {
      id: '1',
      title: 'Mathematics Final',
      date: 'June 15, 2023',
      appliedOn: 'June 1, 2023',
      status: 'Pending Review',
      statusColor: '#FFC107',
    },
    {
      id: '2',
      title: 'English Literature Essay',
      date: 'June 20, 2023',
      appliedOn: 'June 2, 2023',
      status: 'Pending Review',
      statusColor: '#FFC107',
    },
  ],
  inProgress: [
    {
      id: '3',
      title: 'Physics Midterm',
      date: 'July 10, 2023',
      appliedOn: 'May 25, 2023',
      status: 'Document Verification',
      statusColor: '#2196F3',
      nextStep: 'Payment',
    },
  ],
  attempted: [
    {
      id: '4',
      title: 'Computer Science Quiz',
      date: 'May 15, 2023',
      attemptedOn: 'May 15, 2023',
      score: '85/100',
      grade: 'A',
      feedback: 'Excellent understanding of core concepts.',
    },
    {
      id: '5',
      title: 'Database Systems Quiz',
      date: 'May 10, 2023',
      attemptedOn: 'May 10, 2023',
      score: '72/100',
      grade: 'B',
      feedback: 'Good work, but needs improvement in normalization concepts.',
    },
  ],
  other: [
    {
      id: '6',
      title: 'Calculus II Final Exam',
      date: 'July 15, 2023',
      deadline: 'July 10, 2023',
      status: 'Not Started',
      statusColor: '#9E9E9E',
    },
  ],
};

const ApplicationsScreen = () => {
  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'applied', title: 'Applied' },
    { key: 'inProgress', title: 'In Progress' },
    { key: 'attempted', title: 'Attempted' },
    { key: 'other', title: 'Other' },
  ]);

  const renderAppliedTab = () => (
    <ScrollView style={styles.tabContent}>
      {applications.applied.length > 0 ? (
        applications.applied.map((app) => (
          <Card key={app.id} style={styles.card}>
            <Card.Content>
              <Title>{app.title}</Title>
              <View style={styles.statusContainer}>
                <Chip style={{ backgroundColor: app.statusColor }} textStyle={{ color: 'white' }}>
                  {app.status}
                </Chip>
              </View>
              <Divider style={styles.divider} />
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Exam Date:</Text>
                <Text>{app.date}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Applied on:</Text>
                <Text>{app.appliedOn}</Text>
              </View>
            </Card.Content>
            <Card.Actions>
              <Button onPress={() => console.log('View details')}>View Details</Button>
              <Button onPress={() => console.log('Track status')}>Track Status</Button>
            </Card.Actions>
          </Card>
        ))
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>No applications found</Text>
          <Button mode="contained" style={styles.emptyStateButton}>Browse Exams</Button>
        </View>
      )}
    </ScrollView>
  );

  const renderInProgressTab = () => (
    <ScrollView style={styles.tabContent}>
      {applications.inProgress.length > 0 ? (
        applications.inProgress.map((app) => (
          <Card key={app.id} style={styles.card}>
            <Card.Content>
              <Title>{app.title}</Title>
              <View style={styles.statusContainer}>
                <Chip style={{ backgroundColor: app.statusColor }} textStyle={{ color: 'white' }}>
                  {app.status}
                </Chip>
              </View>
              <Divider style={styles.divider} />
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Exam Date:</Text>
                <Text>{app.date}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Applied on:</Text>
                <Text>{app.appliedOn}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Next Step:</Text>
                <Text style={styles.nextStep}>{app.nextStep}</Text>
              </View>
            </Card.Content>
            <Card.Actions>
              <Button onPress={() => console.log('View details')}>View Details</Button>
              <Button mode="contained" onPress={() => console.log('Continue')}>Continue</Button>
            </Card.Actions>
          </Card>
        ))
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>No applications in progress</Text>
        </View>
      )}
    </ScrollView>
  );

  const renderAttemptedTab = () => (
    <ScrollView style={styles.tabContent}>
      {applications.attempted.length > 0 ? (
        applications.attempted.map((app) => (
          <Card key={app.id} style={styles.card}>
            <Card.Content>
              <Title>{app.title}</Title>
              <View style={styles.scoreContainer}>
                <Chip style={styles.scoreChip}>
                  Score: {app.score}
                </Chip>
                <Chip style={styles.gradeChip}>
                  Grade: {app.grade}
                </Chip>
              </View>
              <Divider style={styles.divider} />
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Exam Date:</Text>
                <Text>{app.date}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Attempted on:</Text>
                <Text>{app.attemptedOn}</Text>
              </View>
              <View style={styles.feedbackContainer}>
                <Text style={styles.feedbackLabel}>Feedback:</Text>
                <Text style={styles.feedback}>{app.feedback}</Text>
              </View>
            </Card.Content>
            <Card.Actions>
              <Button onPress={() => console.log('View details')}>View Details</Button>
              <Button onPress={() => console.log('View certificate')}>View Certificate</Button>
            </Card.Actions>
          </Card>
        ))
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>No attempted exams</Text>
        </View>
      )}
    </ScrollView>
  );

  const renderOtherTab = () => (
    <ScrollView style={styles.tabContent}>
      {applications.other.length > 0 ? (
        applications.other.map((app) => (
          <Card key={app.id} style={styles.card}>
            <Card.Content>
              <Title>{app.title}</Title>
              <View style={styles.statusContainer}>
                <Chip style={{ backgroundColor: app.statusColor }} textStyle={{ color: 'white' }}>
                  {app.status}
                </Chip>
              </View>
              <Divider style={styles.divider} />
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Exam Date:</Text>
                <Text>{app.date}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Deadline:</Text>
                <Text>{app.deadline}</Text>
              </View>
            </Card.Content>
            <Card.Actions>
              <Button onPress={() => console.log('View details')}>View Details</Button>
              <Button mode="contained" onPress={() => console.log('Apply')}>Apply</Button>
            </Card.Actions>
          </Card>
        ))
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>No other exams</Text>
        </View>
      )}
    </ScrollView>
  );

  const renderScene = ({ route }) => {
    switch (route.key) {
      case 'applied':
        return renderAppliedTab();
      case 'inProgress':
        return renderInProgressTab();
      case 'attempted':
        return renderAttemptedTab();
      case 'other':
        return renderOtherTab();
      default:
        return null;
    }
  };

  return (
    <TabView
      navigationState={{ index, routes }}
      renderScene={renderScene}
      onIndexChange={setIndex}
      renderTabBar={props => (
        <TabBar
          {...props}
          scrollEnabled
          style={styles.tabBar}
          indicatorStyle={styles.indicator}
          labelStyle={styles.label}
        />
      )}
    />
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#6200EE',
  },
  indicator: {
    backgroundColor: 'white',
  },
  label: {
    color: 'white',
    fontSize: 12,
  },
  tabContent: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  card: {
    marginBottom: 16,
    borderRadius: 8,
  },
  statusContainer: {
    flexDirection: 'row',
    marginTop: 8,
  },
  divider: {
    marginVertical: 12,
  },
  detailRow: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  detailLabel: {
    width: 100,
    fontWeight: 'bold',
  },
  nextStep: {
    fontWeight: 'bold',
    color: '#2196F3',
  },
  scoreContainer: {
    flexDirection: 'row',
    marginTop: 8,
  },
  scoreChip: {
    marginRight: 8,
    backgroundColor: '#E0E0E0',
  },
  gradeChip: {
    backgroundColor: '#4CAF50',
  },
  feedbackContainer: {
    marginTop: 8,
  },
  feedbackLabel: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  feedback: {
    fontStyle: 'italic',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    marginTop: 50,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  emptyStateButton: {
    backgroundColor: '#6200EE',
  },
});

export default ApplicationsScreen;