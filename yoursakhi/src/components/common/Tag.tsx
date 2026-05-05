import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors, typography, radius, spacing } from '../../theme';

interface TagProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
  size?: 'sm' | 'md';
}

export const Tag: React.FC<TagProps> = ({
  label,
  selected = false,
  onPress,
  style,
  size = 'md',
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.75}
      style={[
        styles.base,
        size === 'sm' && styles.small,
        selected ? styles.selected : styles.unselected,
        style,
      ]}
    >
      <Text
        style={[
          styles.label,
          size === 'sm' && styles.labelSmall,
          { color: selected ? colors.textOnPrimary : colors.textSecondary },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    margin: spacing.xs,
  },
  small: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs + 2,
  },
  selected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  unselected: {
    backgroundColor: 'rgba(201,110,139,0.08)',
    borderColor: 'rgba(201,110,139,0.2)',
  },
  label: {
    ...typography.captionMedium,
    fontSize: 13,
  },
  labelSmall: {
    fontSize: 12,
  },
});
