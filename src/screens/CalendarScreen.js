import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Modal, TouchableOpacity, Alert, Platform, StatusBar } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { Card, Title, Paragraph, FAB, TextInput, Button, IconButton, Text, Switch, Chip, Surface, Divider } from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';
import * as Notifications from 'expo-notifications';

// Configure notifications
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

const CalendarScreen = () => {
  const [selected, setSelected] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [viewMode, setViewMode] = useState('month');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [showEndTimePicker, setShowEndTimePicker] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: '',
    startDate: new Date(),
    endDate: new Date(),
    location: '',
    notes: '',
    color: '#1a73e8',
    hasAlarm: false,
    alarmMinutes: 15,
    category: 'personal'
  });
  
  // Request notification permissions
  useEffect(() => {
    requestNotificationPermissions();
  }, []);

  const requestNotificationPermissions = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please enable notifications to use alarm feature.');
    }
  };
  
  // Mock data for events with authentic Google Calendar structure
  const [events, setEvents] = useState({
    '2023-06-15': [
      { 
        id: '1', 
        title: 'Mathematics Final Exam', 
        startTime: '10:00 AM', 
        endTime: '12:00 PM', 
        location: 'Hall A', 
        type: 'exam',
        color: '#d93025',
        hasAlarm: true,
        alarmMinutes: 30
      }
    ],
    '2023-06-18': [
      { 
        id: '2', 
        title: 'Physics Midterm', 
        startTime: '2:00 PM', 
        endTime: '4:00 PM', 
        location: 'Hall B', 
        type: 'exam',
        color: '#d93025',
        hasAlarm: true,
        alarmMinutes: 15
      }
    ],
    '2023-06-20': [
      { 
        id: '3', 
        title: 'Computer Science Project', 
        startTime: '11:00 AM', 
        endTime: '1:00 PM', 
        location: 'Lab 3', 
        type: 'exam',
        color: '#d93025',
        hasAlarm: false
      },
      { 
        id: '4', 
        title: 'Study Group Meeting', 
        startTime: '4:00 PM', 
        endTime: '6:00 PM', 
        location: 'Library', 
        type: 'personal',
        color: '#1a73e8',
        hasAlarm: true,
        alarmMinutes: 10
      }
    ]
  });

  const colorOptions = [
    '#1a73e8', // Google Blue
    '#d93025', // Google Red
    '#f9ab00', // Google Yellow
    '#137333', // Google Green
    '#9c27b0', // Purple
    '#ff6d01', // Orange
    '#795548', // Brown
    '#607d8b'  // Blue Grey
  ];

  const alarmOptions = [
    { label: '5 minutes', value: 5 },
    { label: '15 minutes', value: 15 },
    { label: '30 minutes', value: 30 },
    { label: '1 hour', value: 60 },
    { label: '1 day', value: 1440 }
  ];

  const getMarkedDates = () => {
    const marked = {};
    Object.keys(events).forEach(date => {
      const dayEvents = events[date];
      marked[date] = {
        marked: true,
        dots: dayEvents.map(event => ({ color: event.color })),
        selected: date === selected,
        selectedColor: date === selected ? '#1a73e8' : undefined
      };
    });
    
    if (selected && !marked[selected]) {
      marked[selected] = {
        selected: true,
        selectedColor: '#1a73e8'
      };
    }
    
    return marked;
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const scheduleNotification = async (event) => {
    if (!event.hasAlarm) return;
    
    const trigger = new Date(event.startDate.getTime() - (event.alarmMinutes * 60 * 1000));
    
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Upcoming Event',
        body: `${event.title} starts in ${event.alarmMinutes} minutes`,
        sound: true,
      },
      trigger,
    });
  };

  const addEvent = async () => {
    if (!newEvent.title.trim()) {
      Alert.alert('Error', 'Please enter an event title');
      return;
    }

    const eventId = Date.now().toString();
    const eventToAdd = {
      ...newEvent,
      id: eventId,
      startTime: formatTime(newEvent.startDate),
      endTime: formatTime(newEvent.endDate)
    };

    const dateKey = newEvent.startDate.toISOString().split('T')[0];
    
    setEvents(prev => ({
      ...prev,
      [dateKey]: [...(prev[dateKey] || []), eventToAdd]
    }));

    if (newEvent.hasAlarm) {
      await scheduleNotification(eventToAdd);
    }

    setModalVisible(false);
    setNewEvent({
      title: '',
      startDate: new Date(),
      endDate: new Date(),
      location: '',
      notes: '',
      color: '#1a73e8',
      hasAlarm: false,
      alarmMinutes: 15,
      category: 'personal'
    });
    
    Alert.alert('Success', 'Event added successfully!');
  };

  const onDateChange = (date, type) => {
    if (type === 'start') {
      setNewEvent(prev => ({ ...prev, startDate: date }));
    } else {
      setNewEvent(prev => ({ ...prev, endDate: date }));
    }
  };

  const renderEvent = (event) => (
    <Surface key={event.id} style={[styles.eventCard, { borderLeftColor: event.color }]} elevation={1}>
      <View style={styles.eventContent}>
        <View style={styles.eventHeader}>
          <View style={styles.eventTitleRow}>
            <View style={[styles.eventColorIndicator, { backgroundColor: event.color }]} />
            <Text style={styles.eventTitle}>{event.title}</Text>
            {event.hasAlarm && (
              <IconButton 
                icon="bell" 
                size={16} 
                iconColor="#5f6368"
                style={styles.alarmBell}
              />
            )}
          </View>
        </View>
        
        <View style={styles.eventDetails}>
          <View style={styles.eventTimeRow}>
            <IconButton icon="clock-outline" size={14} iconColor="#5f6368" style={styles.detailIcon} />
            <Text style={styles.eventTime}>{event.startTime} - {event.endTime}</Text>
          </View>
          
          {event.location && (
            <View style={styles.eventLocationRow}>
              <IconButton icon="map-marker-outline" size={14} iconColor="#5f6368" style={styles.detailIcon} />
              <Text style={styles.eventLocation}>{event.location}</Text>
            </View>
          )}
        </View>
        
        <Chip 
          mode="outlined" 
          style={[styles.eventTypeChip, { borderColor: event.color }]}
          textStyle={{ color: event.color, fontSize: 11 }}
        >
          {event.type.toUpperCase()}
        </Chip>
      </View>
    </Surface>
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#ffffff" barStyle="dark-content" />
      
      {/* Google Calendar Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Calendar</Text>
        <View style={styles.headerActions}>
          <IconButton 
            icon="magnify" 
            size={24} 
            iconColor="#5f6368"
            onPress={() => {}}
          />
          <IconButton 
            icon="dots-vertical" 
            size={24} 
            iconColor="#5f6368"
            onPress={() => {}}
          />
        </View>
      </View>

      {/* View Mode Selector */}
      <View style={styles.viewModeContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.viewModeScroll}>
          {['Month', 'Week', 'Day', 'Agenda'].map((mode) => (
            <Chip
              key={mode}
              mode={viewMode === mode.toLowerCase() ? 'flat' : 'outlined'}
              selected={viewMode === mode.toLowerCase()}
              onPress={() => setViewMode(mode.toLowerCase())}
              style={styles.viewModeChip}
              selectedColor="#1a73e8"
              textStyle={{ 
                color: viewMode === mode.toLowerCase() ? '#ffffff' : '#5f6368',
                fontSize: 13
              }}
            >
              {mode}
            </Chip>
          ))}
        </ScrollView>
      </View>

      {/* Calendar Component */}
      <Calendar
        style={styles.calendar}
        theme={{
          backgroundColor: '#ffffff',
          calendarBackground: '#ffffff',
          textSectionTitleColor: '#5f6368',
          selectedDayBackgroundColor: '#1a73e8',
          selectedDayTextColor: '#ffffff',
          todayTextColor: '#1a73e8',
          dayTextColor: '#202124',
          textDisabledColor: '#dadce0',
          dotColor: '#1a73e8',
          selectedDotColor: '#ffffff',
          arrowColor: '#1a73e8',
          monthTextColor: '#202124',
          indicatorColor: '#1a73e8',
          textDayFontFamily: 'System',
          textMonthFontFamily: 'System',
          textDayHeaderFontFamily: 'System',
          textDayFontWeight: '400',
          textMonthFontWeight: '600',
          textDayHeaderFontWeight: '600',
          textDayFontSize: 16,
          textMonthFontSize: 18,
          textDayHeaderFontSize: 13
        }}
        onDayPress={(day) => setSelected(day.dateString)}
        markedDates={getMarkedDates()}
        markingType={'multi-dot'}
        hideExtraDays={true}
        firstDay={0}
        showWeekNumbers={false}
        disableMonthChange={false}
        hideDayNames={false}
        showSixWeeks={false}
      />

      {/* Events List */}
      <ScrollView style={styles.eventsContainer} showsVerticalScrollIndicator={false}>
        {selected && (
          <View style={styles.selectedDateHeader}>
            <Text style={styles.selectedDateTitle}>
              {formatDate(new Date(selected))}
            </Text>
          </View>
        )}
        
        {selected && events[selected] ? (
          events[selected].map(renderEvent)
        ) : selected ? (
          <View style={styles.noEventsContainer}>
            <Text style={styles.noEventsText}>No events for this day</Text>
            <Button 
              mode="outlined" 
              onPress={() => setModalVisible(true)}
              style={styles.addEventButton}
              labelStyle={{ color: '#1a73e8' }}
            >
              Add Event
            </Button>
          </View>
        ) : (
          <View style={styles.noEventsContainer}>
            <Text style={styles.noEventsText}>Select a date to view events</Text>
          </View>
        )}
      </ScrollView>

      {/* Floating Action Button */}
      <FAB
        style={styles.fab}
        icon="plus"
        onPress={() => setModalVisible(true)}
        color="#ffffff"
      />

      {/* Add Event Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <IconButton
                icon="close"
                size={24}
                onPress={() => setModalVisible(false)}
                iconColor="#5f6368"
              />
              <Text style={styles.modalTitle}>New Event</Text>
              <Button
                mode="contained"
                onPress={addEvent}
                style={styles.saveButton}
                buttonColor="#1a73e8"
                labelStyle={{ fontSize: 14 }}
              >
                Save
              </Button>
            </View>
            
            <Divider style={styles.divider} />
            
            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Event Title */}
              <TextInput
                label="Event title"
                value={newEvent.title}
                onChangeText={(text) => setNewEvent(prev => ({ ...prev, title: text }))}
                style={styles.input}
                mode="outlined"
                outlineColor="#dadce0"
                activeOutlineColor="#1a73e8"
              />
              
              {/* Date and Time */}
              <Text style={styles.sectionTitle}>Date & Time</Text>
              <View style={styles.dateTimeContainer}>
                <TouchableOpacity 
                  style={styles.dateTimeButton}
                  onPress={() => setShowDatePicker(true)}
                >
                  <IconButton icon="calendar" size={16} iconColor="#5f6368" style={styles.dateTimeIcon} />
                  <Text style={styles.dateTimeText}>
                    {newEvent.startDate.toLocaleDateString()}
                  </Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={styles.dateTimeButton}
                  onPress={() => setShowTimePicker(true)}
                >
                  <IconButton icon="clock-outline" size={16} iconColor="#5f6368" style={styles.dateTimeIcon} />
                  <Text style={styles.dateTimeText}>
                    {formatTime(newEvent.startDate)}
                  </Text>
                </TouchableOpacity>
              </View>
              
              <View style={styles.dateTimeContainer}>
                <TouchableOpacity 
                  style={styles.dateTimeButton}
                  onPress={() => setShowEndTimePicker(true)}
                >
                  <IconButton icon="clock-outline" size={16} iconColor="#5f6368" style={styles.dateTimeIcon} />
                  <Text style={styles.dateTimeText}>
                    End: {formatTime(newEvent.endDate)}
                  </Text>
                </TouchableOpacity>
              </View>
              
              {/* Location */}
              <TextInput
                label="Location"
                value={newEvent.location}
                onChangeText={(text) => setNewEvent(prev => ({ ...prev, location: text }))}
                style={styles.input}
                mode="outlined"
                outlineColor="#dadce0"
                activeOutlineColor="#1a73e8"
                left={<TextInput.Icon icon="map-marker-outline" />}
              />
              
              {/* Notes */}
              <TextInput
                label="Notes"
                value={newEvent.notes}
                onChangeText={(text) => setNewEvent(prev => ({ ...prev, notes: text }))}
                style={styles.input}
                mode="outlined"
                outlineColor="#dadce0"
                activeOutlineColor="#1a73e8"
                multiline
                numberOfLines={3}
              />
              
              {/* Color Selection */}
              <Text style={styles.sectionTitle}>Color</Text>
              <View style={styles.colorContainer}>
                {colorOptions.map((color) => (
                  <TouchableOpacity
                    key={color}
                    style={[
                      styles.colorOption,
                      { backgroundColor: color },
                      newEvent.color === color && styles.selectedColor
                    ]}
                    onPress={() => setNewEvent(prev => ({ ...prev, color }))}
                  />
                ))}
              </View>
              
              {/* Category */}
              <Text style={styles.sectionTitle}>Category</Text>
              <View style={styles.categoryContainer}>
                <Chip
                  mode={newEvent.category === 'personal' ? 'flat' : 'outlined'}
                  selected={newEvent.category === 'personal'}
                  onPress={() => setNewEvent(prev => ({ ...prev, category: 'personal' }))}
                  style={styles.categoryChip}
                  selectedColor="#1a73e8"
                >
                  Personal
                </Chip>
                <Chip
                  mode={newEvent.category === 'exam' ? 'flat' : 'outlined'}
                  selected={newEvent.category === 'exam'}
                  onPress={() => setNewEvent(prev => ({ ...prev, category: 'exam' }))}
                  style={styles.categoryChip}
                  selectedColor="#1a73e8"
                >
                  Exam
                </Chip>
              </View>
              
              {/* Alarm Settings */}
              <View style={styles.alarmContainer}>
                <View style={styles.alarmHeader}>
                  <Text style={styles.sectionTitle}>Notification</Text>
                  <Switch
                    value={newEvent.hasAlarm}
                    onValueChange={(value) => setNewEvent(prev => ({ ...prev, hasAlarm: value }))}
                    color="#1a73e8"
                  />
                </View>
                
                {newEvent.hasAlarm && (
                  <View style={styles.alarmOptionsContainer}>
                    <Text style={styles.alarmLabel}>Remind me:</Text>
                    <View style={styles.alarmChipsContainer}>
                      {alarmOptions.map((option) => (
                        <Chip
                          key={option.value}
                          mode={newEvent.alarmMinutes === option.value ? 'flat' : 'outlined'}
                          selected={newEvent.alarmMinutes === option.value}
                          onPress={() => setNewEvent(prev => ({ ...prev, alarmMinutes: option.value }))}
                          style={styles.alarmChip}
                          selectedColor="#1a73e8"
                          textStyle={{ fontSize: 12 }}
                        >
                          {option.label}
                        </Chip>
                      ))}
                    </View>
                  </View>
                )}
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Date/Time Pickers */}
      {showDatePicker && (
        <DateTimePicker
          value={newEvent.startDate}
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {
            setShowDatePicker(false);
            if (selectedDate) {
              onDateChange(selectedDate, 'start');
            }
          }}
        />
      )}
      
      {showTimePicker && (
        <DateTimePicker
          value={newEvent.startDate}
          mode="time"
          display="default"
          onChange={(event, selectedTime) => {
            setShowTimePicker(false);
            if (selectedTime) {
              onDateChange(selectedTime, 'start');
            }
          }}
        />
      )}
      
      {showEndTimePicker && (
        <DateTimePicker
          value={newEvent.endDate}
          mode="time"
          display="default"
          onChange={(event, selectedTime) => {
            setShowEndTimePicker(false);
            if (selectedTime) {
              onDateChange(selectedTime, 'end');
            }
          }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e8eaed',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '400',
    color: '#202124',
    fontFamily: 'System',
  },
  headerActions: {
    flexDirection: 'row',
  },
  viewModeContainer: {
    backgroundColor: '#ffffff',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e8eaed',
  },
  viewModeScroll: {
    paddingHorizontal: 16,
  },
  viewModeChip: {
    marginRight: 8,
    height: 32,
  },
  calendar: {
    borderBottomWidth: 1,
    borderBottomColor: '#e8eaed',
    paddingBottom: 10,
  },
  eventsContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 16,
  },
  selectedDateHeader: {
    paddingVertical: 20,
    paddingHorizontal: 4,
  },
  selectedDateTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#202124',
  },
  eventCard: {
    marginBottom: 8,
    borderRadius: 8,
    borderLeftWidth: 4,
    backgroundColor: '#ffffff',
  },
  eventContent: {
    padding: 16,
  },
  eventHeader: {
    marginBottom: 8,
  },
  eventTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  eventColorIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#202124',
    flex: 1,
  },
  alarmBell: {
    margin: 0,
    padding: 0,
  },
  eventDetails: {
    marginBottom: 12,
  },
  eventTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  eventLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailIcon: {
    margin: 0,
    padding: 0,
    marginRight: 4,
  },
  eventTime: {
    fontSize: 14,
    color: '#5f6368',
  },
  eventLocation: {
    fontSize: 14,
    color: '#5f6368',
  },
  eventTypeChip: {
    alignSelf: 'flex-start',
    height: 24,
  },
  noEventsContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  noEventsText: {
    fontSize: 16,
    color: '#5f6368',
    marginBottom: 16,
  },
  addEventButton: {
    borderColor: '#1a73e8',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#1a73e8',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: '90%',
    paddingBottom: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '500',
    color: '#202124',
  },
  saveButton: {
    borderRadius: 20,
  },
  divider: {
    marginBottom: 16,
  },
  input: {
    marginBottom: 16,
    marginHorizontal: 16,
    backgroundColor: '#ffffff',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#202124',
    marginHorizontal: 16,
    marginBottom: 12,
    marginTop: 8,
  },
  dateTimeContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 12,
  },
  dateTimeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginRight: 12,
    flex: 1,
    borderWidth: 1,
    borderColor: '#dadce0',
  },
  dateTimeIcon: {
    margin: 0,
    padding: 0,
  },
  dateTimeText: {
    fontSize: 14,
    color: '#202124',
    marginLeft: 8,
  },
  colorContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: 16,
    marginBottom: 20,
  },
  colorOption: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 12,
    marginBottom: 8,
    borderWidth: 3,
    borderColor: 'transparent',
  },
  selectedColor: {
    borderColor: '#202124',
  },
  categoryContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 20,
  },
  categoryChip: {
    marginRight: 12,
  },
  alarmContainer: {
    marginHorizontal: 16,
    marginBottom: 20,
  },
  alarmHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  alarmOptionsContainer: {
    marginTop: 8,
  },
  alarmLabel: {
    fontSize: 14,
    color: '#5f6368',
    marginBottom: 8,
  },
  alarmChipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  alarmChip: {
    marginRight: 8,
    marginBottom: 8,
  },
});

export default CalendarScreen;