import React from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import Onboarding from 'react-native-onboarding-swiper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const OnboardingScreen = ({ navigation }) => {
  const handleDone = async () => {
    try {
      await AsyncStorage.setItem('hasSeenOnboarding', 'true');
      navigation.replace('Login');
    } catch (error) {
      console.error('Error saving onboarding status:', error);
      navigation.replace('Login');
    }
  };

  const Dot = ({ selected }) => (
    <View
      style={{
        width: selected ? 22 : 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#fff',
        marginHorizontal: 4,
        opacity: selected ? 1 : 0.5,
      }}
    />
  );

  const pages = [
    {
      backgroundColor: '#0ea5e9',
      image: (
        <View style={styles.imageContainer}>
          <View style={[styles.bubble, { backgroundColor: 'rgba(255,255,255,0.18)', top: -12, right: -12 }]} />
          <View style={[styles.bubble, { backgroundColor: 'rgba(255,255,255,0.14)', bottom: -12, left: -12, width: width*0.32, height: width*0.32, borderRadius: width*0.16 }]} />
          <Text style={styles.iconText}>🚗</Text>
        </View>
      ),
      title: 'Learn to Drive Smart',
      subtitle: 'Interactive lessons, progress tracking and bite‑sized learning',
    },
    {
      backgroundColor: '#8b5cf6',
      image: (
        <View style={styles.imageContainer}>
          <View style={[styles.bubble, { backgroundColor: 'rgba(255,255,255,0.18)', top: -10, right: -10 }]} />
          <Text style={styles.iconText}>🧠</Text>
        </View>
      ),
      title: 'Practice & Exams',
      subtitle: 'Mock tests with instant feedback and explanations',
    },
    {
      backgroundColor: '#10b981',
      image: (
        <View style={styles.imageContainer}>
          <View style={[styles.bubble, { backgroundColor: 'rgba(255,255,255,0.18)', top: -8, right: -8 }]} />
          <Text style={styles.iconText}>🛡️</Text>
        </View>
      ),
      title: 'Safety First',
      subtitle: 'Tips, alerts and best practices to stay safe on roads',
    },
    {
      backgroundColor: '#111827',
      image: (
        <View style={styles.imageContainer}>
          <View style={[styles.bubble, { backgroundColor: 'rgba(255,255,255,0.16)', top: -8, right: -8 }]} />
          <Text style={styles.iconText}>🏁</Text>
        </View>
      ),
      title: 'Ready to Start?',
      subtitle: 'Sign in or create an account to begin your journey',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Onboarding
        pages={pages}
        onDone={handleDone}
        onSkip={handleDone}
        showSkip={true}
        titleStyles={styles.title}
        subTitleStyles={styles.subtitle}
        bottomBarHighlight={false}
        controlStatusBar={false}
        DotComponent={Dot}
        containerStyles={{ paddingBottom: 28 }}
        bottomBarColor="transparent"
        SkipButtonComponent={(props) => (
          <TouchableOpacity {...props} style={styles.btnGhost}>
            <Text style={styles.btnGhostText}>Skip</Text>
          </TouchableOpacity>
        )}
        NextButtonComponent={(props) => (
          <TouchableOpacity {...props} style={styles.btnPrimary}>
            <Text style={styles.btnPrimaryText}>Next</Text>
          </TouchableOpacity>
        )}
        DoneButtonComponent={(props) => (
          <TouchableOpacity {...props} style={[styles.btnPrimary, { backgroundColor: '#10b981' }]}>
            <Text style={styles.btnPrimaryText}>Get Started</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageContainer: {
    width: width * 0.4,
    height: width * 0.4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: width * 0.2,
    marginBottom: 20,
  },
  iconText: {
    fontSize: 80,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
    paddingHorizontal: 20,
    lineHeight: 24,
  },
  bubble: {
    position: 'absolute',
    width: width * 0.36,
    height: width * 0.36,
    borderRadius: (width * 0.36) / 2,
  },
  btnPrimary: {
    backgroundColor: '#111827',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginHorizontal: 8,
  },
  btnPrimaryText: {
    color: '#fff',
    fontWeight: '700',
  },
  btnGhost: {
    borderColor: '#fff',
    borderWidth: 2,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginHorizontal: 8,
  },
  btnGhostText: {
    color: '#fff',
    fontWeight: '700',
  },
});

export default OnboardingScreen;
