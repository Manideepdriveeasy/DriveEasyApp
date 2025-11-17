import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

import car1 from '../assets/car1.png';
import car3 from '../assets/car3.png';

const CourseCard = ({ title, image, onSelect }) => {
  return (
    <ImageBackground source={image} resizeMode="cover" imageStyle={styles.cardImage} style={styles.card}>
      <View style={styles.cardOverlay} />
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{title}</Text>
        <TouchableOpacity style={styles.cardButton} onPress={onSelect}>
          <Text style={styles.cardButtonText}>Select</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

export default function ChooseCourseScreen() {
  const navigation = useNavigation();

  const goToBooking = (courseKey) => {
    navigation.navigate('Booking', { courseKey });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Choose Your Course</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 16 }} showsVerticalScrollIndicator={false}>
        <CourseCard
          title="Complete Driving - With License"
          image={car3}
          onSelect={() => goToBooking('with_license')}
        />
        <CourseCard
          title="Complete Driving - Without License"
          image={car1}
          onSelect={() => goToBooking('without_license')}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f7fb' },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 6,
  },
  backBtn: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center', backgroundColor: '#eef2ff' },
  backIcon: { fontSize: 22, color: '#334155' },
  headerTitle: { fontSize: 18, fontWeight: '800', color: '#0f172a' },

  card: {
    height: 170,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  cardImage: { borderRadius: 16 },
  cardOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.25)' },
  cardContent: { flex: 1, padding: 14, justifyContent: 'space-between' },
  cardTitle: { color: '#fff', fontSize: 18, fontWeight: '800' },
  cardButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#ffd029',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  cardButtonText: { fontWeight: '700', color: '#0f172a' },
});
