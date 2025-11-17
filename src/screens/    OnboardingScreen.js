import React from 'react';
import { Image } from 'react-native';
import Onboarding from 'react-native-onboarding-swiper';

export default function OnboardingScreen({ navigation }) {
  return (
    <Onboarding
      onSkip={() => navigation.replace("Login")}
      onDone={() => navigation.replace("Login")}
      
      pages={[
        {
          backgroundColor: '#fff',
          image: (
            <Image
              source={require('../assets/car1.png')}
              style={{ width: 250, height: 250 }}
              resizeMode="contain"
            />
          ),
          title: 'Learn car driving',
          subtitle: 'Learn car driving in just 30 days with easy instructors',
        },
        {
          backgroundColor: '#f7e8ff',
          image: (
            <Image
              source={require('../assets/decor.png')}
              style={{ width: 250, height: 250 }}
              resizeMode="contain"
            />
          ),
          title: 'Car Decors',
          subtitle: 'Car decors are available for your comfort',
        },
        {
          backgroundColor: '#e8f9ff',
          image: (
            <Image
              source={require('../assets/car3.png')}
              style={{ width: 250, height: 250 }}
              resizeMode="contain"
            />
          ),
          title: 'Highly Featured Cars',
          subtitle: 'Well highly featured cars are available',
        },
      ]}
    />
  );
}
