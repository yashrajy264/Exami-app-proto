import React from 'react';
import { View, StyleSheet, Image, Dimensions } from 'react-native';
import { Button, Text, Title } from 'react-native-paper';
import Swiper from 'react-native-swiper';

const { width, height } = Dimensions.get('window');

const OnboardingScreen = ({ navigation }) => {
  const slides = [
    {
      key: '1',
      title: 'Welcome to Exami',
      text: 'Your complete examination companion',
      image: require('../../assets/onboarding1.png'),
    },
    {
      key: '2',
      title: 'Track Your Exams',
      text: 'Keep track of all your examinations in one place',
      image: require('../../assets/onboarding2.png'),
    },
    {
      key: '3',
      title: 'Never Miss a Deadline',
      text: 'Get notifications about upcoming exams and deadlines',
      image: require('../../assets/onboarding3.png'),
    },
  ];

  return (
    <View style={styles.container}>
      <Swiper
        style={styles.wrapper}
        showsButtons={false}
        loop={false}
        dotStyle={styles.dot}
        activeDotStyle={styles.activeDot}
        paginationStyle={styles.pagination}
      >
        {slides.map((slide) => (
          <View key={slide.key} style={styles.slide}>
            <Image source={slide.image} style={styles.image} resizeMode="contain" />
            <Title style={styles.title}>{slide.title}</Title>
            <Text style={styles.text}>{slide.text}</Text>
          </View>
        ))}
      </Swiper>
      <View style={styles.buttonContainer}>
        <Button
          mode="contained"
          style={styles.button}
          onPress={() => navigation.navigate('Auth')}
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
    backgroundColor: '#fff',
  },
  wrapper: {},
  slide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  image: {
    width: width * 0.8,
    height: height * 0.4,
    marginBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#6200EE',
  },
  text: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
  },
  dot: {
    backgroundColor: 'rgba(98, 0, 238, 0.3)',
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 3,
    marginRight: 3,
  },
  activeDot: {
    backgroundColor: '#6200EE',
    width: 12,
    height: 12,
    borderRadius: 6,
    marginLeft: 3,
    marginRight: 3,
  },
  pagination: {
    bottom: 100,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 50,
    width: '100%',
    paddingHorizontal: 20,
  },
  button: {
    backgroundColor: '#6200EE',
    paddingVertical: 8,
  },
});

export default OnboardingScreen;