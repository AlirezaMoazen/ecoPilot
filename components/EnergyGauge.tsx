import React from 'react';
import { View, StyleSheet, Text, Platform } from 'react-native';
import { EcoColors } from '@/constants/theme';

interface EnergyGaugeProps {
  currentKw: number;
  maxKw?: number;
}

/**
 * Circular energy gauge built with pure Views (no SVG dependency needed).
 * Shows current power draw with a segmented arc ring.
 * Uses rotate + translateY transforms that work on both iOS and Android.
 */
export function EnergyGauge({ currentKw, maxKw = 3.0 }: EnergyGaugeProps) {
  const progress = Math.min(currentKw / maxKw, 1);

  return (
    <View style={styles.container}>
      {/* Outer glow — iOS only since Android doesn't support shadowColor on non-elevation Views */}
      {Platform.OS === 'ios' && (
        <View style={[styles.glowRing, { shadowColor: EcoColors.blue }]} />
      )}
      {/* Android subtle glow alternative */}
      {Platform.OS === 'android' && (
        <View style={styles.androidGlow} />
      )}
      {/* Background ring */}
      <View style={styles.outerRing}>
        {/* Progress indicator segments */}
        <View style={styles.segmentsContainer}>
          {Array.from({ length: 30 }).map((_, i) => {
            const segmentProgress = i / 30;
            const isActive = segmentProgress <= progress * 0.75;
            const angle = -135 + (i * 270) / 30;
            // Smooth gradient: blue → cyan → lime
            let segColor = 'rgba(74, 144, 217, 0.12)';
            if (isActive) {
              if (segmentProgress < 0.33) segColor = EcoColors.blue;
              else if (segmentProgress < 0.66) segColor = EcoColors.blueLight;
              else segColor = EcoColors.lime;
            }
            return (
              <View
                key={i}
                style={[
                  styles.segment,
                  {
                    backgroundColor: segColor,
                    transform: [
                      { rotate: `${angle}deg` },
                      { translateY: -82 },
                    ],
                    opacity: isActive ? 1 : 0.3,
                  },
                ]}
              />
            );
          })}
        </View>
        {/* Inner circle */}
        <View style={styles.innerCircle}>
          <Text style={styles.valueText}>{currentKw.toFixed(2)}</Text>
          <Text style={styles.unitText}>kW</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 220,
    width: 220,
  },
  glowRing: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 25,
    elevation: 0,
  },
  androidGlow: {
    position: 'absolute',
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: 'rgba(74, 144, 217, 0.08)',
  },
  outerRing: {
    width: 210,
    height: 210,
    borderRadius: 105,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  segmentsContainer: {
    position: 'absolute',
    width: 210,
    height: 210,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segment: {
    position: 'absolute',
    width: 4,
    height: 14,
    borderRadius: 2,
  },
  innerCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: EcoColors.navyBg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(74, 144, 217, 0.15)',
    // Elevation for Android depth
    ...Platform.select({
      android: { elevation: 4 },
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
      },
    }),
  },
  valueText: {
    fontSize: 40,
    fontWeight: '700',
    color: EcoColors.textPrimary,
    letterSpacing: -1,
  },
  unitText: {
    fontSize: 15,
    color: EcoColors.textMuted,
    marginTop: -4,
    fontWeight: '500',
  },
});
