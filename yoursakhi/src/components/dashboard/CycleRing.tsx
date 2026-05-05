import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { colors, typography, spacing } from '../../theme';

const { width } = Dimensions.get('window');
const RING_SIZE = width * 0.65;

interface CycleRingProps {
  currentDay: number;
  totalDays: number;
  phase: string;
  status: string;
}

export const CycleRing: React.FC<CycleRingProps> = ({
  currentDay,
  totalDays,
  phase,
  status,
}) => {
  const progress = currentDay / totalDays;
  const rotation = progress * 360;

  return (
    <View style={styles.container}>
      <View style={styles.ringOuter}>
        {/* Simple ring visualization using border segments */}
        <View style={[styles.ringInner, { transform: [{ rotate: `${rotation}deg` }] }]}>
          <View style={styles.indicator} />
        </View>
        
        <View style={styles.content}>
          <Text style={styles.status}>{status}</Text>
          <Text style={styles.dayNumber}>{currentDay}</Text>
          <Text style={styles.dayLabel}>Day of Cycle</Text>
          <View style={styles.phaseBadge}>
            <Text style={styles.phaseText}>{phase}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing.lg,
  },
  ringOuter: {
    width: RING_SIZE,
    height: RING_SIZE,
    borderRadius: RING_SIZE / 2,
    borderWidth: 12,
    borderColor: 'rgba(201, 110, 139, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    shadowColor: '#C96E8B',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  ringInner: {
    position: 'absolute',
    width: RING_SIZE,
    height: RING_SIZE,
    borderRadius: RING_SIZE / 2,
    borderWidth: 12,
    borderColor: 'transparent',
    borderTopColor: colors.primary,
    zIndex: 1,
  },
  indicator: {
    position: 'absolute',
    top: -6,
    left: RING_SIZE / 2 - 8,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.primary,
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  status: {
    ...typography.captionMedium,
    color: colors.primary,
    marginBottom: spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  dayNumber: {
    ...typography.hero,
    fontSize: 56,
    color: colors.textPrimary,
    lineHeight: 60,
  },
  dayLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  phaseBadge: {
    backgroundColor: 'rgba(155, 114, 170, 0.1)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 999,
  },
  phaseText: {
    ...typography.label,
    color: colors.purple,
    fontSize: 10,
  },
});
