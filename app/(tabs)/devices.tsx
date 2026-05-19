import React, { useState } from 'react';
import { ScrollView, View, StyleSheet, Text, Pressable, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

import { DeviceCard } from '@/components/DeviceCard';
import { FilterChips } from '@/components/FilterChips';
import { EcoColors, Spacing, Radius } from '@/constants/theme';
import { useEcoStore } from '@/store/EcoContext';

const FILTER_OPTIONS = ['All', 'On', 'High Usage', 'By Room'];

export default function DevicesScreen() {
  const { devices } = useEcoStore();
  const [filter, setFilter] = useState('All');

  const filteredDevices = (() => {
    switch (filter) {
      case 'On':
        return devices.filter((d) => d.isOn);
      case 'High Usage':
        return [...devices].sort((a, b) => b.watts - a.watts);
      case 'By Room':
        return [...devices].sort((a, b) => a.room.localeCompare(b.room));
      default:
        return devices;
    }
  })();

  const totalWatts = devices.filter((d) => d.isOn).reduce((sum, d) => sum + d.watts, 0);
  const activeCount = devices.filter((d) => d.isOn).length;


  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>My Devices</Text>
          <Pressable
            style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}
            accessibilityLabel="Add new device"
            accessibilityRole="button"
          >
            <MaterialIcons name="add" size={22} color={EcoColors.navyBg} />
          </Pressable>
        </View>

        {/* Summary strip */}
        <View style={styles.summaryStrip}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>{devices.length}</Text>
            <Text style={styles.summaryLabel}>Total</Text>
          </View>
          <View style={styles.summaryDot} />
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryValue, { color: EcoColors.lime }]}>{activeCount}</Text>
            <Text style={styles.summaryLabel}>Active</Text>
          </View>
          <View style={styles.summaryDot} />
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryValue, { color: EcoColors.lemon }]}>
              {totalWatts >= 1000 ? `${(totalWatts / 1000).toFixed(1)} kW` : `${totalWatts} W`}
            </Text>
            <Text style={styles.summaryLabel}>Drawing</Text>
          </View>
        </View>

        {/* Filter Chips */}
        <FilterChips options={FILTER_OPTIONS} selected={filter} onSelect={setFilter} />

        {/* Device List */}
        <View style={styles.deviceList}>
          {filteredDevices.map((device) => (
            <DeviceCard key={device.id} device={device} />
          ))}
        </View>

        {/* Empty state */}
        {filteredDevices.length === 0 && (
          <View style={styles.emptyState}>
            <MaterialIcons name="devices-other" size={48} color={EcoColors.textMuted} />
            <Text style={styles.emptyText}>No devices match this filter</Text>
          </View>
        )}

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
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: EcoColors.textPrimary,
    letterSpacing: -0.3,
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: Radius.md,
    backgroundColor: EcoColors.lime,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonPressed: {
    opacity: 0.7,
  },
  summaryStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: EcoColors.cardBgSolid,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(74, 144, 217, 0.12)',
  },
  summaryItem: {
    alignItems: 'center',
    flex: 1,
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: '700',
    color: EcoColors.textPrimary,
  },
  summaryLabel: {
    fontSize: 11,
    color: EcoColors.textMuted,
    marginTop: 2,
  },
  summaryDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: EcoColors.textMuted,
    opacity: 0.4,
  },
  deviceList: {
    marginTop: Spacing.md,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
    gap: 12,
  },
  emptyText: {
    fontSize: 14,
    color: EcoColors.textMuted,
  },
  bottomSpacer: {
    height: 20,
  },
});
