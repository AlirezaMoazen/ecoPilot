import React from 'react';
import { ScrollView, View, StyleSheet, Text, Pressable, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

import { AutomationCard } from '@/components/AutomationCard';
import { EcoColors, Spacing, CardStyle, Radius } from '@/constants/theme';
import { ELECTRICITY_PRICES } from '@/constants/mockData';
import { useEcoStore } from '@/store/EcoContext';

export default function ScheduleScreen() {
  const { automations } = useEcoStore();
  
  const maxPrice = Math.max(...ELECTRICITY_PRICES.map((p) => p.price));
  const cheapestPrice = Math.min(...ELECTRICITY_PRICES.map((p) => p.price));
  const currentPrice = ELECTRICITY_PRICES[5].price;

  const timelineItems = [
    { device: 'Washing Machine', start: '11 PM', end: '1 AM', color: EcoColors.lemon, icon: 'local-laundry-service' as const },
    { device: 'Water Heater', start: '12 AM', end: '2 AM', color: EcoColors.blue, icon: 'hot-tub' as const },
    { device: 'AC Off', start: '11:30 PM', end: '6 AM', color: EcoColors.textMuted, icon: 'ac-unit' as const },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <MaterialIcons name="schedule" size={28} color={EcoColors.blue} />
          <Text style={styles.title}>Smart Schedule</Text>
        </View>

        {/* Timeline Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <MaterialIcons name="timeline" size={18} color={EcoColors.blue} />
            <Text style={styles.cardTitle}>Next 24 Hours</Text>
          </View>
          {timelineItems.map((item, i) => (
            <View key={i} style={[styles.timelineItem, i === timelineItems.length - 1 && { marginBottom: 0 }]}>
              <View style={[styles.tlIcon, { backgroundColor: `${item.color}22` }]}>
                <MaterialIcons name={item.icon} size={18} color={item.color} />
              </View>
              <View style={styles.tlInfo}>
                <Text style={styles.tlName} numberOfLines={1}>{item.device}</Text>
                <Text style={styles.tlTime}>{item.start} — {item.end}</Text>
              </View>
              <View style={[styles.tlBar, { backgroundColor: `${item.color}30` }]}>
                <View style={[styles.tlFill, { backgroundColor: item.color, width: '60%' }]} />
              </View>
            </View>
          ))}
        </View>

        {/* Electricity Price Chart */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <MaterialIcons name="bolt" size={18} color={EcoColors.lemon} />
            <Text style={styles.cardTitle}>Electricity Price</Text>
            <View style={styles.spacer} />
            <Text style={styles.priceNow}>€{currentPrice.toFixed(2)}/kWh</Text>
          </View>
          <View style={styles.chart}>
            {ELECTRICITY_PRICES.map((item, i) => {
              const barHeight = Math.max(Math.round((item.price / maxPrice) * 70), 4);
              const isNow = i === 5; // Hardcoded "Now" for prototype
              return (
                <View key={i} style={styles.barGroup}>
                  <View style={styles.barWrap}>
                    {isNow && <Text style={styles.nowIndicator}>Now</Text>}
                    <View
                      style={[
                        styles.bar,
                        {
                          height: barHeight,
                          backgroundColor: item.isCheap ? EcoColors.lime : EcoColors.navyBgLighter,
                          opacity: isNow ? 1 : 0.6,
                        },
                      ]}
                    />
                  </View>
                  <Text style={[styles.hourLabel, isNow && { color: EcoColors.textPrimary, fontWeight: '700' }]} numberOfLines={1}>
                    {item.hour.replace(' AM', 'a').replace(' PM', 'p')}
                  </Text>
                </View>
              );
            })}
          </View>
          <View style={styles.priceInfo}>
            <View style={styles.priceRow}>
              <View style={[styles.legendDot, { backgroundColor: EcoColors.lime }]} />
              <Text style={styles.legendText}>Cheapest: €{cheapestPrice.toFixed(2)}/kWh</Text>
            </View>
            <Text style={styles.legendHint}>Best time for heavy appliances</Text>
          </View>
        </View>

        {/* Active Automations */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Active Automations</Text>
          <Text style={styles.count}>
            {automations.filter((a) => a.isActive).length}/{automations.length}
          </Text>
        </View>
        {automations.map((a) => (
          <AutomationCard key={a.id} automation={a} />
        ))}

        {/* Create Button */}
        <Pressable
          style={({ pressed }) => [styles.createBtn, pressed && styles.createBtnPressed]}
          accessibilityLabel="Create new automation"
          accessibilityRole="button"
        >
          <MaterialIcons name="add" size={22} color={EcoColors.navyBg} />
          <Text style={styles.createText}>Create Automation</Text>
        </Pressable>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: EcoColors.navyBg },
  container: { flex: 1 },
  content: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: Platform.OS === 'android' ? 24 : 12,
  },
  header: {
    flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: Spacing.xl,
  },
  title: { fontSize: 26, fontWeight: '700', color: EcoColors.textPrimary, letterSpacing: -0.3 },
  card: { ...CardStyle, marginBottom: Spacing.xl },
  cardHeader: {
    flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: Spacing.lg,
  },
  cardTitle: { fontSize: 15, fontWeight: '700', color: EcoColors.textPrimary },
  spacer: { flex: 1 },
  priceNow: { fontSize: 14, fontWeight: '700', color: EcoColors.lemon },
  // Timeline
  timelineItem: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.md },
  tlIcon: {
    width: 38, height: 38, borderRadius: Radius.sm,
    alignItems: 'center', justifyContent: 'center', marginRight: Spacing.md,
  },
  tlInfo: { flex: 1 },
  tlName: { fontSize: 14, fontWeight: '600', color: EcoColors.textPrimary },
  tlTime: { fontSize: 11, color: EcoColors.textMuted, marginTop: 1 },
  tlBar: { width: 60, height: 6, borderRadius: 3, overflow: 'hidden' },
  tlFill: { height: 6, borderRadius: 3 },
  // Chart
  chart: {
    flexDirection: 'row', justifyContent: 'space-between',
    height: 80, alignItems: 'flex-end', marginBottom: Spacing.sm,
  },
  barGroup: { flex: 1, alignItems: 'center' },
  barWrap: { flex: 1, width: '100%', justifyContent: 'flex-end', alignItems: 'center' },
  bar: { width: 14, borderRadius: 5, minHeight: 4 },
  nowIndicator: { fontSize: 8, color: EcoColors.textPrimary, fontWeight: '700', marginBottom: 2 },
  hourLabel: { marginTop: 4, fontSize: 7, color: EcoColors.textMuted },
  priceInfo: { marginTop: Spacing.sm },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 8, height: 8, borderRadius: 4 },
  legendText: { fontSize: 12, color: EcoColors.textSecondary, fontWeight: '500' },
  legendHint: { fontSize: 11, color: EcoColors.textMuted, marginTop: 2, marginLeft: 14 },
  // Section
  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    marginBottom: Spacing.md, marginTop: Spacing.sm,
  },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: EcoColors.textPrimary },
  count: { fontSize: 12, color: EcoColors.textMuted },
  // Create button
  createBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 8, paddingVertical: 16, borderRadius: Radius.lg,
    marginTop: Spacing.sm, backgroundColor: EcoColors.lime,
  },
  createBtnPressed: { opacity: 0.8 },
  createText: { fontSize: 15, fontWeight: '700', color: EcoColors.navyBg },
  bottomSpacer: { height: 20 },
});
