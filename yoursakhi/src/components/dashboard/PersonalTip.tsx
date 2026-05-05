import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography, radius } from '../../theme';

interface PersonalTipProps {
  tip: string;
  category?: string;
}

export const PersonalTip: React.FC<PersonalTipProps> = ({
  tip,
  category = 'Personal Tip',
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.icon}>💡</Text>
        <Text style={styles.category}>{category}</Text>
      </View>
      <Text style={styles.tip}>{tip}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFF0F5',
    borderRadius: radius.xl,
    padding: spacing.base,
    borderLeftWidth: 3,
    borderLeftColor: colors.primary,
    marginHorizontal: spacing.base,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  icon: {
    fontSize: 16,
    marginRight: spacing.xs,
  },
  category: {
    ...typography.captionMedium,
    color: colors.primary,
  },
  tip: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 22,
    fontSize: 13,
  },
});
