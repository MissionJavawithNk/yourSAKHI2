import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, radius, shadow } from '../../theme';

interface CareCardProps {
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  tag?: string;
  onPress?: () => void;
}

export const CareCard: React.FC<CareCardProps> = ({
  title,
  description,
  icon,
  tag,
  onPress,
}) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={styles.card}>
      <LinearGradient
        colors={['#F8E8F0', '#FDF0F6']}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.content}>
          <View style={styles.textArea}>
            {tag && (
              <View style={styles.tagBadge}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            )}
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.description}>{description}</Text>
          </View>
          <View style={styles.iconContainer}>
            <Ionicons name={icon} size={32} color={colors.primary} />
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xl,
    overflow: 'hidden',
    marginBottom: spacing.base,
    ...shadow.sm,
    borderWidth: 1,
    borderColor: 'rgba(201,110,139,0.05)',
  },
  gradient: {
    padding: spacing.base,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textArea: {
    flex: 1,
    marginRight: spacing.sm,
  },
  tagBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primary,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    marginBottom: spacing.xs,
  },
  tagText: {
    ...typography.label,
    color: '#FFFFFF',
    fontSize: 10,
    fontFamily: 'Poppins_600SemiBold',
  },
  title: {
    ...typography.subheading,
    color: colors.textPrimary,
    marginBottom: 4,
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
  },
  description: {
    ...typography.caption,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(201,110,139,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

