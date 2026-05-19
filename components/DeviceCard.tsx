import React from 'react';
import { View, StyleSheet, Text, Switch, Platform } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { EcoColors, Radius, Spacing, CardStyle } from '@/constants/theme';
import type { Device } from '@/constants/mockData';
import { useEcoStore } from '@/store/EcoContext';

interface DeviceCardProps {
  device: Device;
  compact?: boolean;
}

/**
 * Mini bar chart showing 24h usage pattern.
 * Uses flex-based bars instead of absolute positioning for cross-platform safety.
 */
function Sparkline({ data, color, width = 100, height = 18 }: { data: number[]; color: string; width?: number; height?: number }) {
  const max = Math.max(...data, 1);

  return (
    <View style={{ width, height, flexDirection: 'row', alignItems: 'flex-end' }}>
      {data.map((v, i) => {
        const barHeight = Math.max(Math.round((v / max) * height), 1);
        return (
          <View
            key={i}
            style={{
              flex: 1,
              height: barHeight,
              backgroundColor: color,
              borderRadius: 1,
              opacity: 0.7,
              marginHorizontal: 0.5,
            }}
          />
        );
      })}
    </View>
  );
}

function getUsageColor(watts: number): string {
  if (watts === 0) return EcoColors.offline;
  if (watts < 200) return EcoColors.lowUsage;
  if (watts < 500) return EcoColors.mediumUsage;
  return EcoColors.highUsage;
}

function formatWatts(watts: number): string {
  if (watts >= 1000) return `${(watts / 1000).toFixed(1)} kW`;
  return `${watts} W`;
}

export function DeviceCard({ device, compact = false }: DeviceCardProps) {
  const { toggleDevice } = useEcoStore();
  const isOn = device.isOn;
  const usageColor = getUsageColor(isOn ? device.watts : 0);

  const handleToggle = (value: boolean) => {
    toggleDevice(device.id, value);
  };


  if (compact) {
    return (
      <View style={styles.compactCard}>
        <View style={[styles.compactIconWrap, { backgroundColor: isOn ? `${usageColor}22` : 'rgba(107,123,141,0.15)' }]}>
          <MaterialIcons name={device.icon as any} size={22} color={isOn ? usageColor : EcoColors.offline} />
        </View>
        <Text style={styles.compactName} numberOfLines={1}>{device.name}</Text>
        <Text style={styles.compactWatts} numberOfLines={1}>{formatWatts(isOn ? device.watts : 0)}</Text>
        <View style={styles.compactStatus}>
          <View style={[styles.statusDot, { backgroundColor: isOn ? EcoColors.online : EcoColors.offline }]} />
          <Text style={[styles.statusText, { color: isOn ? EcoColors.online : EcoColors.offline }]}>
            {isOn ? 'ON' : 'OFF'}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.card, { borderLeftColor: usageColor }]}>
      <View style={styles.cardContent}>
        <View style={[styles.iconWrap, { backgroundColor: isOn ? `${usageColor}22` : 'rgba(107,123,141,0.15)' }]}>
          <MaterialIcons name={device.icon as any} size={26} color={isOn ? usageColor : EcoColors.offline} />
        </View>
        <View style={styles.info}>
          <Text style={styles.deviceName} numberOfLines={1}>{device.name}</Text>
          <Text style={styles.room} numberOfLines={1}>{device.room} · {formatWatts(isOn ? device.watts : 0)}</Text>
          <Sparkline data={device.sparkline} color={usageColor} width={100} height={18} />
        </View>
        <View style={styles.rightSection}>
          <Switch
            value={isOn}
            onValueChange={handleToggle}
            trackColor={{ false: EcoColors.offline, true: `${EcoColors.lime}88` }}
            thumbColor={Platform.OS === 'android' ? (isOn ? EcoColors.lime : EcoColors.gainsboro) : undefined}
            ios_backgroundColor={EcoColors.offline}
          />
          <Text style={[styles.statusLabel, { color: isOn ? EcoColors.lime : EcoColors.offline }]}>
            {isOn ? 'ON' : 'OFF'}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    ...CardStyle,
    marginBottom: Spacing.md,
    borderLeftWidth: 3,
    overflow: 'hidden',
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  deviceName: {
    fontSize: 16,
    fontWeight: '600',
    color: EcoColors.textPrimary,
  },
  room: {
    fontSize: 13,
    color: EcoColors.textMuted,
    marginBottom: 4,
  },
  rightSection: {
    alignItems: 'center',
    gap: 4,
    marginLeft: Spacing.sm,
  },
  statusLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  // Compact (horizontal carousel) styles
  compactCard: {
    ...CardStyle,
    width: 105,
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.sm,
    marginRight: Spacing.md,
  },
  compactIconWrap: {
    width: 40,
    height: 40,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  compactName: {
    fontSize: 11,
    fontWeight: '600',
    color: EcoColors.textSecondary,
    marginBottom: 2,
    textAlign: 'center',
  },
  compactWatts: {
    fontSize: 13,
    fontWeight: '700',
    color: EcoColors.textPrimary,
    marginBottom: 6,
  },
  compactStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
