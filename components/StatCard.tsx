import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { EcoColors, Radius, Spacing, CardStyle } from '@/constants/theme';

interface StatCardProps {
  label: string;
  value: string;
  icon?: string;
  accentColor?: string;
  trend?: {
    value: string;
    isPositive: boolean; // true = good (e.g. less usage), false = bad
  };
}

export function StatCard({ label, value, accentColor = EcoColors.blue, trend }: StatCardProps) {
  return (
    <View style={[styles.card, { borderTopColor: accentColor }]}>
      <Text style={styles.label} numberOfLines={1}>{label}</Text>
      <Text style={[styles.value, { color: accentColor }]} numberOfLines={1}>{value}</Text>
      {trend && (
        <View style={styles.trendRow}>
          <MaterialIcons 
            name={trend.isPositive ? "arrow-downward" : "arrow-upward"} 
            size={12} 
            color={trend.isPositive ? EcoColors.lime : EcoColors.offline} 
          />
          <Text style={[styles.trendText, { color: trend.isPositive ? EcoColors.lime : EcoColors.offline }]}>
            {trend.value}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    ...CardStyle,
    borderTopWidth: 2,
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.md,
  },
  label: {
    fontSize: 12,
    color: EcoColors.textMuted,
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  value: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    gap: 2,
    backgroundColor: 'rgba(255,255,255,0.03)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: Radius.sm,
  },
  trendText: {
    fontSize: 10,
    fontWeight: '600',
  },
});
