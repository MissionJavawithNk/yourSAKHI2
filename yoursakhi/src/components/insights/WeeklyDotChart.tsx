import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography, radius } from '../../theme';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// Intensity: 0 = none, 1 = light, 2 = moderate, 3 = heavy
const sampleData = [1, 0, 2, 3, 2, 1, 0];

const intensityConfig = [
  { color: 'rgba(201,110,139,0.1)', label: '' },
  { color: 'rgba(201,110,139,0.35)', label: 'Gentle' },
  { color: 'rgba(201,110,139,0.65)', label: 'Moderate' },
  { color: colors.primary, label: 'Intense' },
];

interface WeeklyDotChartProps {
  data?: number[];
  title?: string;
}

export const WeeklyDotChart: React.FC<WeeklyDotChartProps> = ({
  data = sampleData,
  title = 'Weekly patterns',
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.chart}>
        {days.map((day, i) => (
          <View key={day} style={styles.dayCol}>
            <View
              style={[
                styles.dot,
                { backgroundColor: intensityConfig[data[i] ?? 0].color },
              ]}
            />
            <Text style={styles.dayLabel}>{day}</Text>
          </View>
        ))}
      </View>
      <View style={styles.legend}>
        {intensityConfig.slice(1).map((item) => (
          <View key={item.label} style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: item.color }]} />
            <Text style={styles.legendLabel}>{item.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.base,
    marginBottom: spacing.base,
  },
  title: {
    ...typography.captionMedium,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  chart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  dayCol: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  dot: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  dayLabel: {
    ...typography.label,
    color: colors.textLight,
    fontSize: 10,
  },
  legend: {
    flexDirection: 'row',
    gap: spacing.base,
    marginTop: spacing.xs,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendLabel: {
    ...typography.label,
    color: colors.textLight,
    fontSize: 10,
  },
});
