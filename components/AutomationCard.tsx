import React from 'react';
import { View, StyleSheet, Text, Switch, Platform } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { EcoColors, Radius, Spacing, CardStyle } from '@/constants/theme';
import type { Automation } from '@/constants/mockData';
import { useEcoStore } from '@/store/EcoContext';

interface AutomationCardProps {
  automation: Automation;
}

export function AutomationCard({ automation }: AutomationCardProps) {
  const { toggleAutomation } = useEcoStore();
  const isActive = automation.isActive;

  const handleToggle = (value: boolean) => {
    toggleAutomation(automation.id, value);
  };


  return (
    <View style={[styles.card, { borderLeftColor: automation.accentColor, borderLeftWidth: 3 }]}>
      <View style={styles.row}>
        <View style={[styles.iconWrap, { backgroundColor: `${automation.accentColor}22` }]}>
          <MaterialIcons name={automation.icon as any} size={22} color={automation.accentColor} />
        </View>
        <View style={styles.info}>
          <Text style={styles.name}>{automation.name}</Text>
          <Text style={styles.description} numberOfLines={2}>{automation.description}</Text>
          <View style={styles.meta}>
            <MaterialIcons name="schedule" size={12} color={EcoColors.textMuted} />
            <Text style={styles.metaText}>Next: {automation.nextRun}</Text>
            <View style={styles.savingsBadge}>
              <MaterialIcons name="savings" size={10} color={EcoColors.lime} />
              <Text style={styles.savingsText}>{automation.monthlySavings}/mo</Text>
            </View>
          </View>
        </View>
        <Switch
          value={isActive}
          onValueChange={handleToggle}
          trackColor={{ false: EcoColors.offline, true: `${automation.accentColor}88` }}
          thumbColor={isActive ? automation.accentColor : EcoColors.gainsboro}
        />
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: EcoColors.textPrimary,
  },
  description: {
    fontSize: 12,
    color: EcoColors.textMuted,
    lineHeight: 17,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  metaText: {
    fontSize: 11,
    color: EcoColors.textMuted,
    marginRight: 8,
  },
  savingsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: `${EcoColors.lime}15`,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: Radius.sm,
  },
  savingsText: {
    fontSize: 10,
    fontWeight: '700',
    color: EcoColors.lime,
  },
});
