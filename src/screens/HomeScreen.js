import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Animated,
  Pressable,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from '../context/AuthContext';
import SuccessDialog from '../components/SuccessDialog';

const HomeScreen = () => {
  const { user, logout } = useAuth();
  const [showSuccess, setShowSuccess] = useState(false);
  const pulse = useRef(new Animated.Value(1)).current;
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const checkJustRegistered = async () => {
      try {
        const flag = await AsyncStorage.getItem('justRegistered');
        if (flag === 'true') {
          setShowSuccess(true);
        }
      } catch (e) {}
    };
    checkJustRegistered();
  }, []);

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.03, duration: 1200, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 1200, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: logout },
    ]);
  };

  const onContinueFromSuccess = async () => {
    try {
      await AsyncStorage.removeItem('justRegistered');
    } catch (e) {}
    setShowSuccess(false);
  };

  const features = [
    { key: 'learn', title: 'Start Learning', subtitle: 'Interactive lessons', icon: '🚘', color: '#0ea5e9' },
    { key: 'exam', title: 'Exams', subtitle: 'Mock tests & scores', icon: '📝', color: '#8b5cf6' },
    { key: 'practice', title: 'Practice Tests', subtitle: 'Question banks', icon: '🎯', color: '#10b981' },
    { key: 'tips', title: 'Tips', subtitle: 'Driving best practices', icon: '💡', color: '#f59e0b' },
  ];

  const FeatureCard = ({ item }) => {
    const scale = useRef(new Animated.Value(1)).current;
    const onPressIn = () => Animated.spring(scale, { toValue: 0.98, useNativeDriver: true }).start();
    const onPressOut = () => Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();
    const onPress = () => {
      Alert.alert(item.title, 'This is a demo action.');
    };
    return (
      <Animated.View style={{ transform: [{ scale }], width: '48%' }}>
        <Pressable onPressIn={onPressIn} onPressOut={onPressOut} onPress={onPress} style={[styles.card, { backgroundColor: '#fff' }] }>
          <View style={[styles.iconBadge, { backgroundColor: item.color + '22' }] }>
            <Text style={[styles.iconBadgeText]}>{item.icon}</Text>
          </View>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
        </Pressable>
      </Animated.View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 96 + Math.max(insets.bottom, 16) }}
      >
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greeting}>Welcome back</Text>
            <Text style={styles.userName}>{user?.first_name || user?.firstName || 'Driver'}</Text>
          </View>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>


        <Animated.View style={[styles.hero, { transform: [{ scale: pulse }] }]}>
          <View style={styles.heroCircleOne} />
          <View style={styles.heroCircleTwo} />
          <Text style={styles.heroEmoji}>🚗</Text>
          <Text style={styles.heroTitle}>Master Your Driving</Text>
          <Text style={styles.heroSubtitle}>Learn, practice and ace your exams</Text>
          <View style={styles.heroActions}>
            <TouchableOpacity style={styles.ctaPrimary} onPress={() => navigation.navigate('ChooseCourse')}>
              <Text style={styles.ctaPrimaryText}>Start Learning</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ctaGhost}>
              <Text style={styles.ctaGhostText}>Practice Test</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Explore Features</Text>
          <Text style={styles.sectionLink}>See all</Text>
        </View>
        <View style={styles.grid}>
          {features.map((f) => (
            <FeatureCard key={f.key} item={f} />
          ))}
        </View>

        <View style={styles.infoBanner}>
          <View style={styles.infoBadge}>
            <Text style={styles.infoBadgeText}>Tip</Text>
          </View>
          <Text style={styles.infoText}>Consistent short practice sessions improve retention better than long cramming.</Text>
        </View>
      </ScrollView>

      <View style={[styles.bottomNav, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <Pressable style={styles.navItem} onPress={() => Alert.alert('Profile', 'Coming soon')}>
          <Text style={styles.navIcon}>👤</Text>
          <Text style={styles.navLabel}>Profile</Text>
        </Pressable>
        <Pressable style={styles.navItem} onPress={() => Alert.alert('Car Decors', 'Coming soon')}>
          <Text style={styles.navIcon}>🚗</Text>
          <Text style={styles.navLabel}>Car Decors</Text>
        </Pressable>
        <Pressable style={[styles.navItem, styles.navItemActive]} onPress={() => { /* already here */ }}>
          <Text style={[styles.navIcon, styles.navActive]}>🏠</Text>
          <Text style={[styles.navLabel, styles.navActive]}>Your Driving</Text>
        </Pressable>
        <Pressable style={styles.navItem} onPress={() => Alert.alert('Tests', 'Coming soon')}>
          <Text style={styles.navIcon}>🧪</Text>
          <Text style={styles.navLabel}>Tests</Text>
        </Pressable>
      </View>

      <SuccessDialog visible={showSuccess} onContinue={onContinueFromSuccess} title="Signup Successful!" />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0b1220' },
  scrollView: { flex: 1 },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 12,
  },
  greeting: { fontSize: 14, color: '#9ca3af' },
  userName: { fontSize: 22, fontWeight: '800', color: '#e5e7eb' },
  logoutButton: { backgroundColor: '#ef4444', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  logoutText: { color: '#fff', fontWeight: '700' },

  hero: {
    marginHorizontal: 16,
    marginTop: 8,
    backgroundColor: '#0ea5e9',
    borderRadius: 20,
    padding: 20,
    overflow: 'hidden',
  },
  heroCircleOne: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(255,255,255,0.18)',
    top: -60,
    right: -40,
  },
  heroCircleTwo: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255,255,255,0.14)',
    bottom: -30,
    left: -30,
  },
  heroEmoji: { fontSize: 42, color: '#fff' },
  heroTitle: { color: '#fff', fontSize: 24, fontWeight: '900', marginTop: 6 },
  heroSubtitle: { color: '#f0f9ff', fontSize: 14, marginTop: 6 },
  heroActions: { flexDirection: 'row', marginTop: 14 },
  ctaPrimary: { backgroundColor: '#111827', borderRadius: 12, paddingVertical: 10, paddingHorizontal: 14 },
  ctaPrimaryText: { color: '#fff', fontWeight: '700' },
  ctaGhost: { borderColor: '#111827', borderWidth: 2, borderRadius: 12, paddingVertical: 10, paddingHorizontal: 14, marginLeft: 10 },
  ctaGhostText: { color: '#111827', fontWeight: '700' },

  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginTop: 20 },
  sectionTitle: { color: '#e5e7eb', fontSize: 18, fontWeight: '800' },
  sectionLink: { color: '#60a5fa', fontWeight: '700' },

  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 12 },
  card: {
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  iconBadge: { width: 42, height: 42, borderRadius: 21, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  iconBadgeText: { fontSize: 22 },
  cardTitle: { color: '#111827', fontWeight: '800', fontSize: 16 },
  cardSubtitle: { color: '#6b7280', fontSize: 13, marginTop: 4 },

  infoBanner: {
    marginHorizontal: 16,
    marginVertical: 24,
    backgroundColor: '#111827',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoBadge: { backgroundColor: '#10b981', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999, marginRight: 10 },
  infoBadgeText: { color: '#fff', fontWeight: '800' },
  infoText: { color: '#e5e7eb', flex: 1, lineHeight: 20 },

  bottomNav: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#ffffff',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#e5e7eb',
    paddingTop: 8,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
  navItem: { alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6, flex: 1 },
  navItemActive: {},
  navIcon: { fontSize: 22, color: '#9ca3af' },
  navLabel: { marginTop: 4, fontSize: 12, color: '#9ca3af', fontWeight: '700' },
  navActive: { color: '#60a5fa' },
});

export default HomeScreen;
