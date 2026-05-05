import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, spacing, typography, radius } from '../../theme';

const moods = [
  { emoji: '😄', label: 'Happy', value: 'happy' },
  { emoji: '😐', label: 'Okay', value: 'okay' },
  { emoji: '😢', label: 'Sad', value: 'sad' },
  { emoji: '😤', label: 'Angry', value: 'angry' },
  { emoji: '😴', label: 'Tired', value: 'tired' },
];

interface MoodPickerProps {
  onSelect?: (mood: string) => void;
}

export const MoodPicker: React.FC<MoodPickerProps> = ({ onSelect }) => {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (value: string) => {
    setSelected(value);
    onSelect?.(value);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.question}>Are you okay? Share how you feel with us.</Text>
      <View style={styles.moodRow}>
        {moods.map((mood) => (
          <TouchableOpacity
            key={mood.value}
            onPress={() => handleSelect(mood.value)}
            style={[
              styles.moodItem,
              selected === mood.value && styles.selectedMood,
            ]}
            activeOpacity={0.7}
          >
            <Text style={[styles.emoji, selected === mood.value && styles.emojiSelected]}>
              {mood.emoji}
            </Text>
            <Text
              style={[
                styles.label,
                { color: selected === mood.value ? colors.primary : colors.textLight },
              ]}
            >
              {mood.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
  },
  question: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.md,
    lineHeight: 20,
  },
  moodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  moodItem: {
    alignItems: 'center',
    padding: spacing.sm,
    borderRadius: radius.lg,
    minWidth: 52,
  },
  selectedMood: {
    backgroundColor: 'rgba(201,110,139,0.1)',
  },
  emoji: {
    fontSize: 28,
    marginBottom: 4,
  },
  emojiSelected: {
    transform: [{ scale: 1.15 }],
  },
  label: {
    ...typography.label,
    fontSize: 10,
  },
});
