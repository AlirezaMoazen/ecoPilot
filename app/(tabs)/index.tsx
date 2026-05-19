import React from 'react';
import { ScrollView, View, StyleSheet, Text, Platform, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

import { EnergyGauge } from '@/components/EnergyGauge';
import { StatCard } from '@/components/StatCard';
import { DeviceCard } from '@/components/DeviceCard';
import { EcoColors, Spacing, CardStyle, Radius } from '@/constants/theme';
import { INSIGHTS } from '@/constants/mockData';
import { useEcoStore } from '@/store/EcoContext';

export default function HomeScreen() {
  const { devices, stats } = useEcoStore();
  
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 18 ? 'Good Afternoon' : 'Good Evening';

  const savingsPercent = Math.min(
    Math.round((stats.savingsThisMonth / stats.savingsGoal) * 100),
    100
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.ecoBadge}>
              <MaterialIcons name="eco" size={18} color={EcoColors.lime} />
            </View>
            <View>
              <Text style={styles.greeting}>{greeting},</Text>
              <Text style={styles.name}>User</Text>
            </View>
          </View>
          <Pressable style={styles.notificationBtn}>
            <MaterialIcons name="notifications-none" size={24} color={EcoColors.textSecondary} />
            <View style={styles.badge} />
          </Pressable>
        </View>

        {/* Energy Gauge */}
        <View style={styles.gaugeContainer}>
          <EnergyGauge currentKw={stats.currentKw} />
          <Text style={styles.gaugeLabel}>Current Power Draw</Text>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <StatCard 
            label="Today's Usage" 
            value={`${stats.todayKwh} kWh`} 
            accentColor={EcoColors.blue} 
            trend={{ value: '12% vs yest', isPositive: true }}
          />
          <View style={styles.statSpacer} />
          <StatCard 
            label="Cost" 
            value={`€${stats.todayCost.toFixed(2)}`} 
            accentColor={EcoColors.lime} 
            trend={{ value: '€0.40 less', isPositive: true }}
          />
        </View>

        {/* Monthly Summary */}
        <View style={styles.monthCard}>
          <View style={styles.monthHeader}>
            <MaterialIcons name="calendar-today" size={16} color={EcoColors.blue} />
            <Text style={styles.monthTitle}>This Month</Text>
          </View>
          <View style={styles.monthStats}>
            <View style={styles.monthStat}>
              <Text style={styles.monthValue}>{stats.monthKwh} kWh</Text>
              <Text style={styles.monthLabel}>Used</Text>
            </View>
            <View style={styles.monthDivider} />
            <View style={styles.monthStat}>
              <Text style={styles.monthValue}>€{stats.monthCost.toFixed(2)}</Text>
              <Text style={styles.monthLabel}>Cost</Text>
            </View>
            <View style={styles.monthDivider} />
            <View style={styles.monthStat}>
              <Text style={[styles.monthValue, { color: EcoColors.lime }]}>
                €{stats.savingsThisMonth.toFixed(2)}
              </Text>
              <Text style={styles.monthLabel}>Saved</Text>
            </View>
          </View>
          {/* Savings progress bar */}
          <View style={styles.savingsBar}>
            <View style={styles.savingsTrack}>
              <View
                style={[
                  styles.savingsFill,
                  { width: `${savingsPercent}%` as any },
                ]}
              />
            </View>
            <Text style={styles.savingsGoalText}>
              {savingsPercent}% of €{stats.savingsGoal} goal
            </Text>
          </View>
        </View>

        {/* Device Carousel */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Active Devices</Text>
          <Pressable hitSlop={8}>
            <Text style={styles.seeAll}>See All →</Text>
          </Pressable>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.deviceCarousel}
        >
          {devices.filter((d) => d.isOn).map((device) => (
            <DeviceCard key={device.id} device={device} compact />
          ))}
        </ScrollView>

        {/* AI Insight Banner */}
        <Pressable style={styles.insightBanner}>
          <View style={styles.insightIcon}>
            <MaterialIcons name="lightbulb" size={22} color={EcoColors.lemon} />
          </View>
          <View style={styles.insightContent}>
            <Text style={styles.insightTitle}>AI Insight</Text>
            <Text style={styles.insightText} numberOfLines={2}>{INSIGHTS[3].description}</Text>
          </View>
          <MaterialIcons name="chevron-right" size={20} color={EcoColors.textMuted} />
        </Pressable>

        {/* Learning Progress */}
        <View style={styles.learningCard}>
          <View style={styles.learningHeader}>
            <MaterialIcons name="psychology" size={20} color={EcoColors.blue} />
            <Text style={styles.learningTitle}>ecoPilot Learning</Text>
          </View>
          <View style={styles.learningBarContainer}>
            <View style={styles.learningTrack}>
              <View style={[styles.learningFill, { width: `${stats.learningProgress}%` as any }]} />
            </View>
            <Text style={styles.learningPercent}>{stats.learningProgress}%</Text>
          </View>
          <Text style={styles.learningDesc}>
            Pattern recognition is {stats.learningProgress}% complete. More data improves suggestions.
          </Text>
        </View>

        {/* Bottom spacer for tab bar clearance */}
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: EcoColors.navyBg,
  },
  container: {
    flex: 1,
    backgroundColor: EcoColors.navyBg,
  },
  content: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: Platform.OS === 'android' ? 24 : 12,
  },
  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  ecoBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: `${EcoColors.lime}18`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  greeting: {
    fontSize: 14,
    color: EcoColors.textMuted,
    fontWeight: '400',
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: EcoColors.textPrimary,
    letterSpacing: -0.3,
  },
  notificationBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: EcoColors.cardBgSolid,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    borderWidth: 1,
    borderColor: 'rgba(74, 144, 217, 0.12)',
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: EcoColors.lime,
    borderWidth: 2,
    borderColor: EcoColors.cardBgSolid,
  },
  // Gauge
  gaugeContainer: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  gaugeLabel: {
    marginTop: Spacing.sm,
    fontSize: 13,
    color: EcoColors.textMuted,
    fontWeight: '500',
  },
  // Stats row
  statsRow: {
    flexDirection: 'row',
    marginBottom: Spacing.xl,
  },
  statSpacer: {
    width: Spacing.md,
  },
  // Monthly card
  monthCard: {
    ...CardStyle,
    marginBottom: Spacing.xl,
  },
  monthHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: Spacing.md,
  },
  monthTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: EcoColors.textSecondary,
  },
  monthStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: Spacing.md,
  },
  monthStat: {
    alignItems: 'center',
  },
  monthValue: {
    fontSize: 18,
    fontWeight: '700',
    color: EcoColors.textPrimary,
  },
  monthLabel: {
    fontSize: 11,
    color: EcoColors.textMuted,
    marginTop: 2,
  },
  monthDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(74, 144, 217, 0.15)',
  },
  savingsBar: {
    marginTop: Spacing.sm,
  },
  savingsTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(168, 224, 108, 0.15)',
    overflow: 'hidden',
  },
  savingsFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: EcoColors.lime,
  },
  savingsGoalText: {
    marginTop: 4,
    fontSize: 11,
    color: EcoColors.textMuted,
    textAlign: 'right',
  },
  // Section
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: EcoColors.textPrimary,
  },
  seeAll: {
    fontSize: 13,
    color: EcoColors.blue,
    fontWeight: '600',
  },
  // Device carousel
  deviceCarousel: {
    paddingBottom: Spacing.xl,
  },
  // AI Insight
  insightBanner: {
    ...CardStyle,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xl,
    borderLeftWidth: 3,
    borderLeftColor: EcoColors.lemon,
  },
  insightIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: `${EcoColors.lemon}18`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  insightContent: {
    flex: 1,
  },
  insightTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: EcoColors.lemon,
    marginBottom: 2,
  },
  insightText: {
    fontSize: 12,
    color: EcoColors.textSecondary,
    lineHeight: 17,
  },
  // Learning
  learningCard: {
    ...CardStyle,
    marginBottom: Spacing.lg,
  },
  learningHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: Spacing.md,
  },
  learningTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: EcoColors.textSecondary,
  },
  learningBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: Spacing.sm,
  },
  learningTrack: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(74, 144, 217, 0.15)',
    overflow: 'hidden',
  },
  learningFill: {
    height: 8,
    borderRadius: 4,
    backgroundColor: EcoColors.blue,
  },
  learningPercent: {
    fontSize: 14,
    fontWeight: '700',
    color: EcoColors.blue,
    width: 38,
    textAlign: 'right',
  },
  learningDesc: {
    fontSize: 11,
    color: EcoColors.textMuted,
    lineHeight: 16,
  },
  bottomSpacer: {
    height: 20,
  },
});
