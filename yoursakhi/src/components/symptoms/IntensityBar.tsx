import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography, radius, shadow } from '../../theme';

type Intensity = 'mild' | 'moderate' | 'severe';

interface IntensityBarProps {
  value: Intensity | null;
  onChange: (value: Intensity) => void;
}

const levels: { value: Intensity; label: string; color: string }[] = [
  { value: 'mild', label: 'Mild', color: '#A8D8B0' },
  { value: 'moderate', label: 'Moderate', color: '#F4C870' },
  { value: 'severe', label: 'Severe', color: '#E07890' },
];

export const IntensityBar: React.FC<IntensityBarProps> = ({ value, onChange }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Intensity</Text>
      <View style={styles.row}>
        {levels.map((level) => (
          <TouchableOpacity
            key={level.value}
            onPress={() => onChange(level.value)}
            style={[
              styles.pill,
              { borderColor: level.color },
              value === level.value && { backgroundColor: level.color },
            ]}
            activeOpacity={0.75}
          >
            <Text
              style={[
                styles.pillText,
                { color: value === level.value ? '#fff' : colors.textSecondary },
              ]}
            >
              {level.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.base,
  },
  label: {
    ...typography.captionMedium,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  pill: {
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    backgroundColor: 'transparent',
  },
  pillText: {
    ...typography.captionMedium,
    fontSize: 13,
  },
});
