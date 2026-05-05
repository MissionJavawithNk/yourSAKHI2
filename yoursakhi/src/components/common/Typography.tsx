import React from 'react';
import { Text, StyleSheet, TextStyle } from 'react-native';
import { colors, typography } from '../../theme';

type TypographyVariant =
  | 'hero'
  | 'heading1'
  | 'heading2'
  | 'heading3'
  | 'subheading'
  | 'body'
  | 'bodyMedium'
  | 'caption'
  | 'captionMedium'
  | 'button'
  | 'label';

interface TypographyProps {
  variant?: TypographyVariant;
  color?: string;
  align?: 'left' | 'center' | 'right';
  style?: TextStyle;
  numberOfLines?: number;
  children: React.ReactNode;
}

export const Typography: React.FC<TypographyProps> = ({
  variant = 'body',
  color,
  align = 'left',
  style,
  numberOfLines,
  children,
}) => {
  const baseStyle = typography[variant];
  const textColor = color ?? getDefaultColor(variant);

  return (
    <Text
      style={[baseStyle, { color: textColor, textAlign: align }, style]}
      numberOfLines={numberOfLines}
    >
      {children}
    </Text>
  );
};

function getDefaultColor(variant: TypographyVariant): string {
  switch (variant) {
    case 'hero':
    case 'heading1':
    case 'heading2':
    case 'heading3':
      return colors.textPrimary;
    case 'subheading':
      return colors.textPrimary;
    case 'body':
    case 'bodyMedium':
      return colors.textSecondary;
    case 'caption':
    case 'captionMedium':
    case 'label':
      return colors.textLight;
    case 'button':
      return colors.textOnPrimary;
    default:
      return colors.textSecondary;
  }
}

const styles = StyleSheet.create({});
