import React from 'react';
import { View, StyleSheet, Text, Pressable } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { EcoColors, Radius, Spacing, CardStyle } from '@/constants/theme';
import type { Insight } from '@/constants/mockData';

interface InsightCardProps {
  insight: Insight;
  onAction?: (id: string) => void;
}

export function InsightCard({ insight, onAction }: InsightCardProps) {
  return (
    <View style={[styles.card, { borderLeftColor: insight.accentColor, borderLeftWidth: 3 }]}>
      <View style={styles.header}>
        <View style={[styles.iconWrap, { backgroundColor: `${insight.accentColor}22` }]}>
          <MaterialIcons name={insight.icon as any} size={20} color={insight.accentColor} />
        </View>
        <Text style={styles.title}>{insight.title}</Text>
        {insight.savings !== '—' && (
          <View style={styles.savingsBadge}>
            <Text style={styles.savingsText}>{insight.savings}</Text>
          </View>
        )}
      </View>
      <Text style={styles.description}>{insight.description}</Text>
      <View style={styles.footer}>
        <Pressable
          style={[styles.actionButton, { backgroundColor: `${insight.accentColor}22`, borderColor: insight.accentColor }]}
          onPress={() => onAction?.(insight.id)}
        >
          <Text style={[styles.actionText, { color: insight.accentColor }]}>{insight.actionLabel}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    ...CardStyle,
    marginBottom: Spacing.md,
    borderLeftWidth: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  iconWrap: {
    width: 34,
    height: 34,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.sm,
  },
  title: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    color: EcoColors.textPrimary,
  },
  savingsBadge: {
    backgroundColor: `${EcoColors.lemon}22`,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: `${EcoColors.lemon}44`,
  },
  savingsText: {
    fontSize: 11,
    fontWeight: '700',
    color: EcoColors.lemon,
  },
  description: {
    fontSize: 13,
    lineHeight: 19,
    color: EcoColors.textSecondary,
    marginBottom: Spacing.md,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  actionButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: Radius.sm,
    borderWidth: 1,
  },
  actionText: {
    fontSize: 13,
    fontWeight: '700',
  },
});
