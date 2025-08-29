import React, { useState } from 'react';
import { View, StyleSheet, StatusBar, TouchableOpacity } from 'react-native';
import { Text, Button, Surface } from 'react-native-paper';
import { MaterialIcons } from '@expo/vector-icons';

const IntroScreen = ({ navigation }) => {
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);

  const languages = ['English', 'Spanish', 'French', 'German', 'Hindi'];

  const handleGetStarted = () => {
    // Navigate to onboarding or auth screen
    navigation.navigate('Signup');
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#f8f9fa" barStyle="dark-content" />
      
      {/* Language Selector */}
      <View style={styles.languageContainer}>
        <TouchableOpacity 
          style={styles.languageSelector}
          onPress={() => setShowLanguageDropdown(!showLanguageDropdown)}
        >
          <MaterialIcons name="language" size={20} color="#1a73e8" />
          <Text style={styles.languageText}>{selectedLanguage}</Text>
          <MaterialIcons 
            name={showLanguageDropdown ? "keyboard-arrow-up" : "keyboard-arrow-down"} 
            size={20} 
            color="#1a73e8" 
          />
        </TouchableOpacity>
        
        {showLanguageDropdown && (
          <Surface style={styles.languageDropdown} elevation={3}>
            {languages.map((language) => (
              <TouchableOpacity
                key={language}
                style={styles.languageOption}
                onPress={() => {
                  setSelectedLanguage(language);
                  setShowLanguageDropdown(false);
                }}
              >
                <Text style={[
                  styles.languageOptionText,
                  selectedLanguage === language && styles.selectedLanguageText
                ]}>
                  {language}
                </Text>
              </TouchableOpacity>
            ))}
          </Surface>
        )}
      </View>

      {/* Main Content */}
      <View style={styles.mainContent}>
        {/* App Icon */}
        <View style={styles.iconContainer}>
          <Surface style={styles.appIcon} elevation={2}>
            <View style={styles.iconContent}>
              {/* Menu/List Icon Design */}
              <View style={styles.iconRow}>
                <View style={[styles.iconLine, styles.longLine]} />
                <View style={styles.iconDot} />
              </View>
              <View style={styles.iconRow}>
                <View style={[styles.iconLine, styles.mediumLine]} />
                <View style={styles.iconDot} />
              </View>
              <View style={styles.iconRow}>
                <View style={[styles.iconLine, styles.shortLine]} />
                <View style={styles.iconDot} />
              </View>
            </View>
          </Surface>
        </View>

        {/* Welcome Text */}
        <Text style={styles.welcomeText}>Welcome to exami</Text>

        {/* Main Heading */}
        <View style={styles.headingContainer}>
          <Text style={styles.headingText}>Your </Text>
          <Text style={[styles.headingText, styles.blueText]}>Exam{"\n"}Journey, </Text>
          <Text style={styles.headingText}>Simplified.</Text>
        </View>
      </View>

      {/* Get Started Button */}
      <View style={styles.buttonContainer}>
        <Button
          mode="contained"
          onPress={handleGetStarted}
          style={styles.getStartedButton}
          buttonColor="#1a73e8"
          labelStyle={styles.buttonLabel}
        >
          Get Started
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 24,
  },
  languageContainer: {
    alignItems: 'flex-start',
    marginTop: 60,
    marginBottom: 40,
    zIndex: 1000,
  },
  languageSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#1a73e8',
    minWidth: 120,
  },
  languageText: {
    fontSize: 14,
    color: '#1a73e8',
    marginHorizontal: 8,
    fontWeight: '500',
  },
  languageDropdown: {
    position: 'absolute',
    top: 45,
    left: 0,
    right: 0,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingVertical: 8,
    minWidth: 120,
  },
  languageOption: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  languageOptionText: {
    fontSize: 14,
    color: '#202124',
  },
  selectedLanguageText: {
    color: '#1a73e8',
    fontWeight: '600',
  },
  mainContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 100,
  },
  iconContainer: {
    marginBottom: 60,
  },
  appIcon: {
    width: 100,
    height: 100,
    borderRadius: 22,
    backgroundColor: '#1a73e8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContent: {
    width: 50,
    height: 50,
    justifyContent: 'space-between',
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 12,
  },
  iconLine: {
    height: 3,
    backgroundColor: '#ffffff',
    borderRadius: 2,
  },
  longLine: {
    width: 32,
  },
  mediumLine: {
    width: 24,
  },
  shortLine: {
    width: 18,
  },
  iconDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#ffffff',
  },
  welcomeText: {
    fontSize: 16,
    color: '#5f6368',
    marginBottom: 24,
    fontWeight: '400',
  },
  headingContainer: {
    alignItems: 'center',
  },
  headingText: {
    fontSize: 36,
    fontWeight: '700',
    color: '#202124',
    textAlign: 'center',
    lineHeight: 44,
  },
  blueText: {
    color: '#1a73e8',
  },
  buttonContainer: {
    paddingBottom: 50,
  },
  getStartedButton: {
    borderRadius: 25,
    paddingVertical: 8,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: '600',
    paddingVertical: 4,
  },
});

export default IntroScreen;