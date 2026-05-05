import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, radius, spacing, typography, shadow } from '../../theme';

interface HealthCardProps {
  cycleDay: number;
  phase: string;
  estimatedPeriod: string;
  mode: 'periods' | 'pcod' | 'menopause';
}

export const HealthCard: React.FC<HealthCardProps> = ({
  cycleDay,
  phase,
  estimatedPeriod,
  mode,
}) => {
  return (
    <LinearGradient
      colors={['#E8C5D8', '#D4A0C0', '#C96E8B']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <View style={styles.topRow}>
        <View>
          <Text style={styles.phaseLabel}>Today's health card</Text>
          <Text style={styles.phase}>{phase}</Text>
        </View>
        <View style={styles.dayBadge}>
          <Text style={styles.dayText}>Cycle Day</Text>
          <Text style={styles.dayNumber}>{cycleDay}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.bottomRow}>
        <Text style={styles.estimatedLabel}>
          Estimated period in: <Text style={styles.estimatedDays}>{estimatedPeriod}</Text>
        </Text>
        <View style={styles.quickActions}>
          <View style={styles.actionPill}>
            <Text style={styles.actionText}>Track symptoms</Text>
          </View>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xxl,
    padding: spacing.lg,
    marginHorizontal: spacing.base,
    ...shadow.lg,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  phaseLabel: {
    ...typography.caption,
    color: 'rgba(255,255,255,0.75)',
    marginBottom: 4,
  },
  phase: {
    ...typography.subheading,
    color: '#FFFFFF',
    fontSize: 16,
  },
  dayBadge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: radius.lg,
    padding: spacing.sm,
    alignItems: 'center',
    minWidth: 64,
  },
  dayText: {
    ...typography.label,
    color: 'rgba(255,255,255,0.85)',
  },
  dayNumber: {
    ...typography.heading2,
    color: '#FFFFFF',
    fontSize: 26,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginVertical: spacing.sm,
  },
  bottomRow: {
    marginTop: spacing.xs,
  },
  estimatedLabel: {
    ...typography.caption,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: spacing.sm,
  },
  estimatedDays: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  quickActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionPill: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  actionText: {
    ...typography.label,
    color: '#FFFFFF',
    fontSize: 12,
  },
});
