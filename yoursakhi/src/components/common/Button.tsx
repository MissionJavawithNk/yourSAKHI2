import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, typography, radius, spacing } from '../../theme';

type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'text';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  style,
  textStyle,
  fullWidth = true,
}) => {
  const isPrimary = variant === 'primary';
  const isOutline = variant === 'outline';
  const isGhost = variant === 'ghost';
  const isText = variant === 'text';

  if (isPrimary) {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.85}
        style={[styles.base, fullWidth && styles.fullWidth, style]}
      >
        <LinearGradient
          colors={['#D4789A', '#C96E8B', '#B85E7B']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.gradient, disabled && styles.disabledGradient]}
        >
          {loading ? (
            <ActivityIndicator color={colors.textOnPrimary} size="small" />
          ) : (
            <Text style={[styles.primaryText, textStyle]}>{label}</Text>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  if (isOutline) {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.7}
        style={[
          styles.base,
          styles.outlineBase,
          fullWidth && styles.fullWidth,
          disabled && styles.disabledOutline,
          style,
        ]}
      >
        <Text style={[styles.outlineText, textStyle]}>{label}</Text>
      </TouchableOpacity>
    );
  }

  if (isText || isGhost) {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled}
        activeOpacity={0.6}
        style={[styles.textBase, style]}
      >
        <Text style={[styles.textLabel, textStyle]}>{label}</Text>
      </TouchableOpacity>
    );
  }

  return null;
};

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.pill,
    overflow: 'hidden',
  },
  fullWidth: {
    width: '100%',
  },
  gradient: {
    paddingVertical: spacing.base,
    paddingHorizontal: spacing.xxl,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    minHeight: 54,
  },
  disabledGradient: {
    opacity: 0.5,
  },
  primaryText: {
    ...typography.button,
    color: colors.textOnPrimary,
    letterSpacing: 0.3,
  },
  outlineBase: {
    borderWidth: 1.5,
    borderColor: colors.primary,
    paddingVertical: spacing.base,
    paddingHorizontal: spacing.xxl,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    minHeight: 54,
  },
  disabledOutline: {
    borderColor: colors.textLight,
  },
  outlineText: {
    ...typography.button,
    color: colors.primary,
  },
  textBase: {
    paddingVertical: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textLabel: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
  },
});
