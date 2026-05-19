import React from 'react';
import { ScrollView, View, StyleSheet, Text, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

import { InsightCard } from '@/components/InsightCard';
import { EcoColors, Spacing, CardStyle, Radius } from '@/constants/theme';
import { INSIGHTS, WEEKLY_USAGE } from '@/constants/mockData';
import { useEcoStore } from '@/store/EcoContext';

function WeeklyChart() {
  const maxKwh = Math.max(...WEEKLY_USAGE.map((d) => Math.max(d.kwh, d.lastWeek)), 1); // fix division by zero

  return (
    <View style={chartStyles.card}>
      <View style={chartStyles.header}>
        <Text style={chartStyles.title}>Weekly Energy Report</Text>
        <View style={chartStyles.legend}>
          <View style={chartStyles.legendItem}>
            <View style={[chartStyles.legendDot, { backgroundColor: EcoColors.lime }]} />
            <Text style={chartStyles.legendText}>This Week</Text>
          </View>
          <View style={chartStyles.legendItem}>
            <View style={[chartStyles.legendDot, { backgroundColor: 'rgba(136, 153, 170, 0.35)' }]} />
            <Text style={chartStyles.legendText}>Last Week</Text>
          </View>
        </View>
      </View>
      <View style={chartStyles.barsContainer}>
        {WEEKLY_USAGE.map((day) => (
          <View key={day.day} style={chartStyles.barGroup}>
            <View style={chartStyles.barWrapper}>
              {/* Last week (ghost) */}
              <View
                style={[
                  chartStyles.bar,
                  chartStyles.barGhost,
                  { height: Math.max(Math.round((day.lastWeek / maxKwh) * 100), 4) },
                ]}
              />
              {/* This week */}
              <View
                style={[
                  chartStyles.bar,
                  chartStyles.barActive,
                  { height: Math.max(Math.round((day.kwh / maxKwh) * 100), 4) },
                ]}
              />
            </View>
            <Text style={chartStyles.dayLabel}>{day.day}</Text>
          </View>
        ))}
      </View>
      {/* Total comparison */}
      <View style={chartStyles.totalRow}>
        <Text style={chartStyles.totalLabel}>Week total:</Text>
        <Text style={chartStyles.totalValue}>
          {WEEKLY_USAGE.reduce((s, d) => s + d.kwh, 0).toFixed(1)} kWh
        </Text>
        <Text style={chartStyles.totalDiff}>
          ↓ {(WEEKLY_USAGE.reduce((s, d) => s + d.lastWeek, 0) - WEEKLY_USAGE.reduce((s, d) => s + d.kwh, 0)).toFixed(1)} kWh less
        </Text>
      </View>
    </View>
  );
}

function LearningProgress() {
  const { stats } = useEcoStore();
  const progress = stats.learningProgress;

  return (
    <View style={learningStyles.card}>
      <View style={learningStyles.row}>
        <View style={learningStyles.ringContainer}>
          <View style={learningStyles.ringOuter}>
            <View style={learningStyles.ringInner}>
              <Text style={learningStyles.ringPercent}>{progress}%</Text>
            </View>
          </View>
          <View style={[learningStyles.progressArc, { opacity: progress / 100 }]} />
        </View>
        <View style={learningStyles.info}>
          <Text style={learningStyles.title}>Learning Progress</Text>
          <Text style={learningStyles.desc}>
            ecoPilot has analyzed {progress}% of your usage patterns. Suggestions improve daily as more data is collected.
          </Text>
        </View>
      </View>
    </View>
  );
}


export default function InsightsScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <MaterialIcons name="psychology" size={28} color={EcoColors.blue} />
          <Text style={styles.title}>AI Insights</Text>
        </View>

        {/* Weekly Chart */}
        <WeeklyChart />

        {/* Smart Suggestions */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Smart Suggestions</Text>
          <View style={styles.sectionBadgeWrap}>
            <Text style={styles.sectionBadge}>{INSIGHTS.length} new</Text>
          </View>
        </View>
        {INSIGHTS.map((insight) => (
          <InsightCard key={insight.id} insight={insight} />
        ))}

        {/* Learning Progress */}
        <LearningProgress />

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
  },
  content: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: Platform.OS === 'android' ? 24 : 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: Spacing.xl,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: EcoColors.textPrimary,
    letterSpacing: -0.3,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
    marginTop: Spacing.sm,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: EcoColors.textPrimary,
  },
  sectionBadgeWrap: {
    backgroundColor: `${EcoColors.lime}18`,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: Radius.full,
  },
  sectionBadge: {
    fontSize: 12,
    fontWeight: '700',
    color: EcoColors.lime,
  },
  bottomSpacer: {
    height: 20,
  },
});

const chartStyles = StyleSheet.create({
  card: {
    ...CardStyle,
    marginBottom: Spacing.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: EcoColors.textPrimary,
  },
  legend: {
    flexDirection: 'row',
    gap: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontSize: 10,
    color: EcoColors.textMuted,
  },
  barsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 120,
    alignItems: 'flex-end',
  },
  barGroup: {
    flex: 1,
    alignItems: 'center',
  },
  barWrapper: {
    flex: 1,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 3,
  },
  bar: {
    width: 12,
    borderRadius: 5,
    minHeight: 4,
  },
  barGhost: {
    backgroundColor: 'rgba(136, 153, 170, 0.2)',
  },
  barActive: {
    backgroundColor: EcoColors.lime,
  },
  dayLabel: {
    marginTop: 6,
    fontSize: 11,
    color: EcoColors.textMuted,
    fontWeight: '500',
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(74, 144, 217, 0.1)',
    gap: 6,
  },
  totalLabel: {
    fontSize: 12,
    color: EcoColors.textMuted,
  },
  totalValue: {
    fontSize: 13,
    fontWeight: '700',
    color: EcoColors.textPrimary,
  },
  totalDiff: {
    fontSize: 12,
    fontWeight: '600',
    color: EcoColors.lime,
    marginLeft: 'auto',
  },
});

const learningStyles = StyleSheet.create({
  card: {
    ...CardStyle,
    marginTop: Spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ringContainer: {
    width: 70,
    height: 70,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.lg,
  },
  ringOuter: {
    width: 66,
    height: 66,
    borderRadius: 33,
    borderWidth: 5,
    borderColor: `${EcoColors.blue}30`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringInner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringPercent: {
    fontSize: 18,
    fontWeight: '700',
    color: EcoColors.blue,
  },
  progressArc: {
    position: 'absolute',
    width: 66,
    height: 66,
    borderRadius: 33,
    borderWidth: 5,
    borderColor: EcoColors.blue,
    borderRightColor: 'transparent',
    borderBottomColor: 'transparent',
    transform: [{ rotate: '-45deg' }],
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: EcoColors.textPrimary,
    marginBottom: 4,
  },
  desc: {
    fontSize: 12,
    color: EcoColors.textMuted,
    lineHeight: 17,
  },
});
