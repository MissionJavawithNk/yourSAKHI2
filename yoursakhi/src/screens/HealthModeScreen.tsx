import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HealthModeCard } from '../components/onboarding/HealthModeCard';
import { Button } from '../components/common/Button';
import { colors, spacing, typography } from '../theme';

type HealthMode = 'periods' | 'pcod' | 'menopause';

interface HealthModeScreenProps {
  onContinue: (mode: HealthMode) => void;
}

export const HealthModeScreen: React.FC<HealthModeScreenProps> = ({ onContinue }) => {
  const [selected, setSelected] = useState<HealthMode | null>(null);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>What brings you{'\n'}here?</Text>
        </View>

        <View style={styles.cards}>
          {(['periods', 'pcod', 'menopause'] as HealthMode[]).map((mode) => (
            <HealthModeCard
              key={mode}
              mode={mode}
              selected={selected === mode}
              onPress={() => setSelected(mode)}
            />
          ))}
        </View>

        <View style={styles.actions}>
          <Button
            label="Continue"
            onPress={() => selected && onContinue(selected)}
            variant="primary"
            disabled={!selected}
          />
          <TouchableOpacity style={styles.learnMore}>
            <Text style={styles.learnMoreText}>Learn more</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xl,
  },
  header: {
    marginBottom: spacing.xxl,
  },
  title: {
    ...typography.hero,
    color: colors.textPrimary,
    lineHeight: 44,
  },
  cards: {
    flex: 1,
    marginBottom: spacing.xl,
  },
  actions: {
    alignItems: 'center',
    gap: spacing.md,
  },
  learnMore: {
    paddingVertical: spacing.sm,
  },
  learnMoreText: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
  },
});
