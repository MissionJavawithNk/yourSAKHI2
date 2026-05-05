import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { CycleRing } from '../components/dashboard/CycleRing';
import { HealthCard } from '../components/dashboard/HealthCard';
import { MoodPicker } from '../components/dashboard/MoodPicker';
import { PersonalTip } from '../components/dashboard/PersonalTip';
import { Card } from '../components/common/Card';
import { colors, spacing, typography, radius, shadow } from '../theme';
import { authService } from '../services/authService';
import { healthService } from '../services/healthService';

interface DashboardScreenProps {
  healthMode: 'periods' | 'pcod' | 'menopause';
  userName?: string;
  navigation: any;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  healthMode,
  userName = 'Naina',
  navigation,
}) => {
  const [dailyTip, setDailyTip] = useState('Stay healthy and happy today! ✨');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeData = async () => {
      try {
        // Fetch the personalized tip from the backend (assuming user is logged in)
        const tip = await healthService.getDailyTip();
        setDailyTip(tip);
      } catch (error) {
        console.warn('Could not fetch daily tip:', error);
      } finally {
        setLoading(false);
      }
    };

    initializeData();
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const quickActions = [
    { icon: 'create-outline', label: 'Track\nSymptoms', screen: 'Track' },
    { icon: 'heart-outline', label: 'Care\nToday', screen: 'Care' },
    { icon: 'book-outline', label: 'Learn', screen: 'Learn' },
    { icon: 'stats-chart-outline', label: 'Insights', screen: 'Insights' },
  ] as const;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{getGreeting()}, {userName} 👋</Text>
            <Text style={styles.subGreeting}>How are you feeling today?</Text>
          </View>
          <View style={styles.headerBtns}>
            <TouchableOpacity 
              style={styles.notificationBtn}
              onPress={() => navigation.navigate('Profile')}
            >
              <Ionicons name="person-circle-outline" size={24} color={colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.notificationBtn, { marginLeft: spacing.sm }]}>
              <Ionicons name="notifications-outline" size={22} color={colors.primary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Cycle Progress Ring */}
        <CycleRing
          currentDay={14}
          totalDays={28}
          phase="Ovulation Phase"
          status="Estimated Period in 4 days"
        />

        {/* Quick actions */}
        <View style={styles.quickActionsRow}>
          {quickActions.map((action) => (
            <TouchableOpacity 
              key={action.label} 
              style={styles.quickAction}
              onPress={() => navigation.navigate(action.screen as any)}
            >
              <View style={styles.quickActionIcon}>
                <Ionicons name={action.icon as any} size={24} color={colors.primary} />
              </View>
              <Text style={styles.quickActionLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Mood section */}
        <Card style={styles.moodCard}>
          <Text style={styles.sectionTitle}>Your mood?</Text>
          <MoodPicker />
        </Card>

        {/* Personal tip */}
        <Text style={styles.sectionTitle2}>Personal Tip</Text>
        <PersonalTip
          tip={dailyTip}
          category="For you today"
        />

        {/* AI insight */}
        <Card style={styles.insightCard}>
          <View style={styles.insightHeader}>
            <Ionicons name="sparkles" size={16} color={colors.primary} style={{ marginRight: 6 }} />
            <Text style={styles.insightTitle}>Daily insight</Text>
          </View>
          <Text style={styles.insightText}>
            Every day helps us understand your body better. You often feel Tired in the afternoons.
          </Text>
        </Card>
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
    paddingBottom: Platform.OS === 'ios' ? 120 : 100, // Account for floating tab bar
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
  },
  headerBtns: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  greeting: {
    ...typography.heading3,
    color: colors.textPrimary,
    fontSize: 20,
    fontFamily: 'Poppins_600SemiBold',
  },
  subGreeting: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  notificationBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.sm,
  },
  quickActionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    marginTop: spacing.lg,
    marginBottom: spacing.lg,
  },
  quickAction: {
    alignItems: 'center',
    flex: 1,
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
    ...shadow.sm,
  },
  quickActionLabel: {
    ...typography.label,
    color: colors.textSecondary,
    textAlign: 'center',
    fontSize: 11,
    lineHeight: 14,
    fontFamily: 'Poppins_500Medium',
  },
  sectionTitle: {
    ...typography.subheading,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.base,
    fontFamily: 'Poppins_600SemiBold',
  },
  sectionTitle2: {
    ...typography.subheading,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.xl,
    marginTop: spacing.lg,
    fontFamily: 'Poppins_600SemiBold',
  },
  moodCard: {
    marginHorizontal: spacing.base,
    padding: 0,
    paddingTop: spacing.base,
  },
  insightCard: {
    marginHorizontal: spacing.base,
    marginTop: spacing.lg,
    padding: spacing.base,
    backgroundColor: '#FFF0F8',
    borderColor: 'rgba(201,110,139,0.15)',
    borderWidth: 1,
  },
  insightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  insightTitle: {
    ...typography.captionMedium,
    color: colors.primary,
    fontFamily: 'Poppins_600SemiBold',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  insightText: {
    ...typography.caption,
    color: colors.textSecondary,
    lineHeight: 20,
  },
});

