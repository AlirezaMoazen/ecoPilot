import React, { useState } from 'react';
import { View, StyleSheet, Text, Pressable, ScrollView } from 'react-native';
import { EcoColors, Radius, Spacing } from '@/constants/theme';

interface FilterChipsProps {
  options: string[];
  selected?: string;
  onSelect?: (option: string) => void;
}

export function FilterChips({ options, selected, onSelect }: FilterChipsProps) {
  const [activeChip, setActiveChip] = useState(selected || options[0]);

  const handlePress = (option: string) => {
    setActiveChip(option);
    onSelect?.(option);
  };

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {options.map((option) => {
        const isActive = activeChip === option;
        return (
          <Pressable
            key={option}
            style={[styles.chip, isActive && styles.chipActive]}
            onPress={() => handlePress(option)}
          >
            <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
              {option}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: Radius.full,
    backgroundColor: EcoColors.cardBgSolid,
    borderWidth: 1,
    borderColor: 'rgba(74, 144, 217, 0.2)',
  },
  chipActive: {
    backgroundColor: `${EcoColors.blue}22`,
    borderColor: EcoColors.blue,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: EcoColors.textMuted,
  },
  chipTextActive: {
    color: EcoColors.blue,
  },
});
