import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, radius } from '../../theme';

interface ArticleCardProps {
  title: string;
  category: string;
  readTime: string;
  icon: keyof typeof Ionicons.glyphMap;
  backgroundColor?: string;
  onPress?: () => void;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({
  title,
  category,
  readTime,
  icon,
  backgroundColor = '#F8E8F0',
  onPress,
}) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={styles.card}>
      <View style={[styles.imagePlaceholder, { backgroundColor }]}>
        <Ionicons name={icon} size={44} color={colors.primary} />
      </View>
      <View style={styles.content}>
        <View style={styles.categoryRow}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{category}</Text>
          </View>
          <Text style={styles.readTime}>{readTime}</Text>
        </View>
        <Text style={styles.title} numberOfLines={2}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 160,
    backgroundColor: '#FFFFFF',
    borderRadius: radius.xl,
    overflow: 'hidden',
    marginRight: spacing.md,
    shadowColor: '#C96E8B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  imagePlaceholder: {
    height: 110,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageEmoji: {
    fontSize: 50,
  },
  content: {
    padding: spacing.sm,
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  categoryBadge: {
    backgroundColor: 'rgba(201,110,139,0.1)',
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  categoryText: {
    ...typography.label,
    color: colors.primary,
    fontSize: 10,
  },
  readTime: {
    ...typography.label,
    color: colors.textLight,
    fontSize: 10,
  },
  title: {
    ...typography.captionMedium,
    color: colors.textPrimary,
    lineHeight: 17,
    fontSize: 12,
  },
});
