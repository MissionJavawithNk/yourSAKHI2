import React from 'react';
import {
  TouchableOpacity,
  View,
  Text,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, shadow, typography } from '../../theme';

type HealthMode = 'periods' | 'pcod' | 'menopause';

interface HealthModeCardProps {
  mode: HealthMode;
  selected: boolean;
  onPress: () => void;
  style?: ViewStyle;
}

const modeConfig: Record<
  HealthMode,
  { label: string; subtitle: string; icon: keyof typeof Ionicons.glyphMap; bg: string; border: string }
> = {
  periods: {
    label: 'Periods',
    subtitle: 'Track cycles and fertile window',
    icon: 'calendar-outline',
    bg: colors.cardPeriods,
    border: colors.cardPeriodsBorder,
  },
  pcod: {
    label: 'PCOD',
    subtitle: 'Manage symptoms and lifestyle',
    icon: 'fitness-outline',
    bg: colors.cardPcod,
    border: colors.cardPcodBorder,
  },
  menopause: {
    label: 'Menopause',
    subtitle: 'Navigate transitions and well-being',
    icon: 'leaf-outline',
    bg: colors.cardMenopause,
    border: colors.cardMenopauseBorder,
  },
};

export const HealthModeCard: React.FC<HealthModeCardProps> = ({
  mode,
  selected,
  onPress,
  style,
}) => {
  const config = modeConfig[mode];

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[
        styles.card,
        { backgroundColor: config.bg, borderColor: config.border },
        selected && styles.selectedCard,
        style,
      ]}
    >
      <View style={styles.iconWrapper}>
        <Ionicons name={config.icon} size={32} color={colors.primary} />
      </View>
      <View style={styles.textArea}>
        <Text style={styles.label}>{config.label}</Text>
        <Text style={styles.subtitle}>{config.subtitle}</Text>
      </View>
      {selected && (
        <View style={styles.checkmark}>
          <Ionicons name="checkmark-sharp" size={18} color="#fff" />
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.xl,
    padding: spacing.base,
    marginBottom: spacing.base,
    borderWidth: 1.5,
    ...shadow.sm,
  },
  selectedCard: {
    borderWidth: 2.5,
    ...shadow.md,
  },
  iconWrapper: {
    width: 56,
    height: 56,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  textArea: {
    flex: 1,
  },
  label: {
    ...typography.heading3,
    color: colors.textPrimary,
    marginBottom: 2,
    fontFamily: 'Poppins_600SemiBold',
  },
  subtitle: {
    ...typography.caption,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  checkmark: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

