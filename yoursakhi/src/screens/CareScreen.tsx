import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  Platform,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { CareCard } from '../components/care/CareCard';
import { colors, spacing, typography, radius, shadow } from '../theme';
import { healthService } from '../services/healthService';

export const CareScreen: React.FC = () => {
  const [waterCount, setWaterCount] = useState(0);
  const [sleepLogged, setSleepLogged] = useState(false);

  const handleAddWater = async () => {
    const newCount = waterCount + 1;
    setWaterCount(newCount);
    try {
      await healthService.logHabits({ waterIntake: newCount * 250 });
    } catch (error) {
      console.warn('Failed to sync water intake');
    }
  };

  const handleLogSleep = async () => {
    setSleepLogged(true);
    try {
      await healthService.logHabits({ sleepHours: 8.0 });
      Alert.alert('Care Logged', 'We recorded your rest! Sleep well. 🌙');
    } catch (error) {
      setSleepLogged(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Care for Today</Text>
          <Ionicons name="sparkles" size={24} color={colors.primary} />
        </View>
        <Text style={styles.subtitle}>Personalised for how you feel</Text>

        <Text style={styles.sectionLabel}>Daily Habits</Text>
        
        {/* Water Intake */}
        <TouchableOpacity style={styles.habitCard} onPress={handleAddWater}>
          <View style={[styles.habitIcon, { backgroundColor: '#E0F2FE' }]}>
            <Ionicons name="water" size={24} color="#0EA5E9" />
          </View>
          <View style={styles.habitContent}>
            <Text style={styles.habitTitle}>Stay Hydrated</Text>
            <Text style={styles.habitSubtitle}>{waterCount * 250}ml logged today</Text>
          </View>
          <View style={styles.addButton}>
            <Ionicons name="add" size={20} color="#FFFFFF" />
          </View>
        </TouchableOpacity>

        {/* Sleep Tracker */}
        <TouchableOpacity 
          style={[styles.habitCard, sleepLogged && styles.habitCardActive]} 
          onPress={handleLogSleep}
          disabled={sleepLogged}
        >
          <View style={[styles.habitIcon, { backgroundColor: '#F5F3FF' }]}>
            <Ionicons name="bed" size={24} color="#8B5CF6" />
          </View>
          <View style={styles.habitContent}>
            <Text style={styles.habitTitle}>Quality Rest</Text>
            <Text style={styles.habitSubtitle}>{sleepLogged ? 'Logged for today' : 'Log your rest'}</Text>
          </View>
          {sleepLogged && <Ionicons name="checkmark-circle" size={24} color={colors.primary} />}
        </TouchableOpacity>

        <Text style={styles.sectionLabel}>Recommended for you</Text>

        <CareCard
          title="Gentle stretching"
          description="A short 10-minute yoga flow designed for cycle day relief."
          icon="fitness-outline"
          tag="Try it"
        />

        <View style={styles.quoteCard}>
          <Ionicons name="flower-outline" size={24} color={colors.primary} style={{ marginBottom: spacing.xs }} />
          <Text style={styles.quoteText}>
            "Every day helps us understand your body better."
          </Text>
          <Text style={styles.quoteNote}>You often feel Tired in the afternoons.</Text>
          <View style={styles.promptRow}>
            <Text style={styles.quotePrompt}>Anything you want me to note today?</Text>
            <Ionicons name="chevron-forward" size={16} color={colors.primary} />
          </View>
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
    paddingTop: spacing.lg,
    paddingBottom: Platform.OS === 'ios' ? 120 : 100,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  title: {
    ...typography.heading2,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
  },
  sectionLabel: {
    ...typography.captionMedium,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    fontSize: 11,
    marginBottom: spacing.sm,
    marginTop: spacing.sm,
    fontFamily: 'Poppins_600SemiBold',
  },
  habitCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadow.sm,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  habitCardActive: {
    borderColor: colors.primary,
    backgroundColor: '#FFF5F7',
  },
  habitIcon: {
    width: 48,
    height: 48,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  habitContent: {
    flex: 1,
  },
  habitTitle: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
    fontFamily: 'Poppins_600SemiBold',
  },
  habitSubtitle: {
    ...typography.caption,
    color: colors.textSecondary,
    fontSize: 12,
  },
  addButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quoteCard: {
    backgroundColor: '#FFF0F8',
    borderRadius: 20,
    padding: spacing.base,
    marginTop: spacing.base,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  quoteText: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
    fontStyle: 'italic',
    marginBottom: spacing.xs,
    lineHeight: 22,
    fontFamily: 'Poppins_500Medium_Italic',
  },
  quoteNote: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  promptRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  quotePrompt: {
    ...typography.caption,
    color: colors.primary,
    fontFamily: 'Poppins_600SemiBold',
  },
});

