import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';

function formatDate(d) {
  return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
}

export default function BookingScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const courseKey = route.params?.courseKey ?? 'with_license';

  const [dateModal, setDateModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [couponOpen, setCouponOpen] = useState(true);

  const price = useMemo(() => {
    const courseFee = 0; // Keep as in screenshot; can be set from backend later
    const taxes = 0;
    const total = courseFee + taxes;
    return { courseFee, taxes, total };
  }, [courseKey]);

  const presetDates = useMemo(() => {
    const today = new Date();
    const t1 = new Date();
    t1.setDate(today.getDate() + 1);
    const t2 = new Date();
    t2.setDate(today.getDate() + 2);
    const t3 = new Date();
    t3.setDate(today.getDate() + 3);
    return [today, t1, t2, t3];
  }, []);

  const canContinue = !!selectedDate;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerRow}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={styles.locPin}>📍</Text>
          <View>
            <Text style={styles.headerTitle}>Home</Text>
            <Text numberOfLines={1} style={styles.headerSubtitle}>Kukatpally Courts Complex, Bhagyanagar Colony, ...</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.headerAction} onPress={() => navigation.goBack()}>
          <Text style={styles.headerActionText}>Back</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16 }} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Select Date</Text>
          </View>
          <TouchableOpacity style={styles.inputRow} onPress={() => setDateModal(true)}>
            <Text style={styles.inputText}>{selectedDate ? formatDate(selectedDate) : 'Choose start date'}</Text>
            <Text style={styles.inputIcon}>📅</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <TouchableOpacity onPress={() => setCouponOpen((p) => !p)} style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Coupons & Offers</Text>
            <Text style={styles.chev}>{couponOpen ? '▾' : '▸'}</Text>
          </TouchableOpacity>
          {couponOpen && (
            <TouchableOpacity style={styles.linkRow}>
              <Text style={styles.linkIcon}>🎁</Text>
              <Text style={styles.linkText}>Redeem Gift Card</Text>
              <Text style={styles.chevSmall}>›</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Price Summary</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Course Fee</Text>
            <Text style={styles.summaryValue}>₹{price.courseFee}</Text>
          </View>
          <View style={[styles.summaryRow, { marginBottom: 8 }]}>
            <Text style={styles.summaryLabel}>Taxes & Fees</Text>
            <Text style={styles.summaryValue}>₹{price.taxes}</Text>
          </View>
          <View style={styles.divider} />
          <View style={[styles.summaryRow, { marginTop: 10 }]}>
            <Text style={[styles.summaryLabel, { fontWeight: '800' }]}>Total Amount</Text>
            <Text style={[styles.summaryValue, { color: '#2563eb', fontWeight: '800' }]}>₹{price.total}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={[styles.cta, !canContinue && styles.ctaDisabled]} disabled={!canContinue} onPress={() => navigation.navigate('Home') }>
          <Text style={styles.ctaText}>Continue</Text>
        </TouchableOpacity>
      </View>

      <Modal visible={dateModal} transparent animationType="fade" onRequestClose={() => setDateModal(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Choose start date</Text>
            {presetDates.map((d, idx) => (
              <TouchableOpacity key={idx} style={styles.dateOption} onPress={() => { setSelectedDate(d); setDateModal(false); }}>
                <Text style={styles.dateOptionText}>{formatDate(d)}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity onPress={() => setDateModal(false)} style={styles.modalClose}>
              <Text style={styles.modalCloseText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const cardBg = '#ffffff';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f7fb' },
  headerRow: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 6,
    backgroundColor: '#f6f7fb',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  locPin: { fontSize: 18, marginRight: 6 },
  headerTitle: { fontSize: 16, fontWeight: '800', color: '#0f172a' },
  headerSubtitle: { fontSize: 12, color: '#6b7280', width: 220 },
  headerAction: { backgroundColor: '#eef2ff', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10 },
  headerActionText: { color: '#334155', fontWeight: '700' },

  section: {
    backgroundColor: cardBg,
    borderRadius: 14,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    padding: 14,
  },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: '#111827' },
  chev: { color: '#64748b', fontSize: 18 },

  inputRow: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  inputText: { color: '#6b7280', fontSize: 14 },
  inputIcon: { fontSize: 18, color: '#64748b' },

  linkRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6 },
  linkIcon: { marginRight: 8 },
  linkText: { color: '#2563eb', fontWeight: '700' },
  chevSmall: { marginLeft: 'auto', color: '#94a3b8' },

  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 6 },
  summaryLabel: { color: '#6b7280' },
  summaryValue: { color: '#111827', fontWeight: '700' },
  divider: { height: 1, backgroundColor: '#e5e7eb' },

  footer: {
    padding: 16,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  cta: { backgroundColor: '#2563eb', paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  ctaDisabled: { backgroundColor: '#93c5fd' },
  ctaText: { color: '#fff', fontSize: 16, fontWeight: '800' },

  modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.25)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  modalCard: { backgroundColor: '#fff', width: '100%', borderRadius: 16, padding: 16 },
  modalTitle: { fontSize: 16, fontWeight: '800', marginBottom: 6, color: '#0f172a' },
  dateOption: { paddingVertical: 12, paddingHorizontal: 8, borderRadius: 10, backgroundColor: '#f8fafc', marginTop: 10 },
  dateOptionText: { fontWeight: '600', color: '#111827' },
  modalClose: { alignSelf: 'flex-start', paddingVertical: 10, paddingHorizontal: 12 },
  modalCloseText: { color: '#ef4444', fontWeight: '700' },
});
