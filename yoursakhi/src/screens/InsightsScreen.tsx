import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { WeeklyDotChart } from '../components/insights/WeeklyDotChart';
import { Card } from '../components/common/Card';
import { colors, spacing, typography, radius } from '../theme';
import { healthService } from '../services/healthService';

export const InsightsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const data = await healthService.getUserDailyLogs();
        setLogs(data);
      } catch (error) {
        console.error('Failed to fetch logs:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, []);

  const weekCheckins = logs.length; // Simple count for now
  const mostFrequentSymptom = 'Cramps'; // Logic can be added later

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Your Journey</Text>
          <TouchableOpacity 
            style={styles.monthBadge}
            onPress={() => navigation.navigate('Calendar')}
          >
            <Ionicons name="calendar-outline" size={14} color={colors.primary} style={{ marginRight: 6 }} />
            <Text style={styles.monthText}>Calendar</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.subtitle}>A gentle look at your patterns</Text>

        {/* Summary insight */}
        <Card style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <Ionicons name="flower-outline" size={20} color={colors.primary} style={{ marginRight: 8 }} />
            <Text style={styles.summaryText}>
              You have checked in for <Text style={styles.bold}>{weekCheckins} days</Text> in total.
              Keep logging to see more patterns! 🌸
            </Text>
          </View>
        </Card>

        {/* Weekly dot chart */}
        <Card style={styles.chartCard}>
          <WeeklyDotChart />
        </Card>

        {/* Stats row */}
        <View style={styles.statsRow}>
          {[
            { label: 'Cycle Length', value: '28', unit: 'days' },
            { label: 'Tracked Days', value: logs.length.toString(), unit: 'total' },
            { label: 'Avg. Intensity', value: 'Moderate', unit: '' },
          ].map((stat) => (
            <Card key={stat.label} style={styles.statCard}>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statUnit}>{stat.unit}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </Card>
          ))}
        </View>

        {/* AI insight */}
        <Card style={styles.aiCard}>
          <View style={styles.aiHeader}>
            <Ionicons name="bulb-outline" size={18} color={colors.purple} style={{ marginRight: 6 }} />
            <Text style={styles.aiTitle}>AI Insight</Text>
          </View>
          <Text style={styles.aiText}>
            Every log helps us understand your body better. You often feel Tired in the afternoons.
            Try a short walk or light stretching around 3–4 PM.
          </Text>
          <TouchableOpacity style={styles.promptRow}>
            <Text style={styles.aiPrompt}>Share more about today</Text>
            <Ionicons name="arrow-forward" size={14} color={colors.primary} />
          </TouchableOpacity>
        </Card>

        {/* Symptom frequency */}
        <Text style={styles.sectionLabel}>Top Symptoms This Month</Text>
        {[
          { symptom: 'Cramps', count: 8, pct: 0.75 },
          { symptom: 'Fatigue', count: 10, pct: 0.9 },
          { symptom: 'Headache', count: 5, pct: 0.45 },
          { symptom: 'Bloating', count: 6, pct: 0.55 },
        ].map((item) => (
          <View key={item.symptom} style={styles.symptomRow}>
            <Text style={styles.symptomName}>{item.symptom}</Text>
            <View style={styles.barTrack}>
              <View style={[styles.barFill, { width: `${item.pct * 100}%` as any }]} />
            </View>
            <Text style={styles.symptomCount}>{item.count}×</Text>
          </View>
        ))}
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
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  title: {
    ...typography.heading2,
    color: colors.textPrimary,
    fontFamily: 'Poppins_600SemiBold',
  },
  monthBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(201,110,139,0.1)',
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  monthText: {
    ...typography.label,
    color: colors.primary,
    fontSize: 12,
    fontFamily: 'Poppins_600SemiBold',
  },
  subtitle: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  summaryCard: {
    padding: spacing.base,
    marginBottom: spacing.base,
    backgroundColor: '#FFF0F8',
    borderColor: 'rgba(201,110,139,0.15)',
    borderWidth: 1,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  summaryText: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 22,
    fontSize: 14,
    flex: 1,
  },
  bold: {
    color: colors.textPrimary,
    fontFamily: 'Poppins_600SemiBold',
  },
  chartCard: {
    padding: 0,
    paddingTop: spacing.base,
    marginBottom: spacing.base,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.base,
  },
  statCard: {
    flex: 1,
    padding: spacing.sm,
    alignItems: 'center',
  },
  statValue: {
    ...typography.heading3,
    color: colors.primary,
    fontSize: 18,
    fontFamily: 'Poppins_600SemiBold',
  },
  statUnit: {
    ...typography.label,
    color: colors.textLight,
    fontSize: 10,
    textAlign: 'center',
  },
  statLabel: {
    ...typography.label,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 2,
    fontSize: 9,
  },
  aiCard: {
    padding: spacing.base,
    marginBottom: spacing.lg,
    backgroundColor: '#F5EEFF',
    borderColor: 'rgba(155,114,170,0.2)',
    borderWidth: 1,
  },
  aiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  aiTitle: {
    ...typography.captionMedium,
    color: colors.purple,
    fontFamily: 'Poppins_600SemiBold',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  aiText: {
    ...typography.caption,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: spacing.sm,
  },
  promptRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  aiPrompt: {
    ...typography.caption,
    color: colors.primary,
    fontFamily: 'Poppins_600SemiBold',
  },
  sectionLabel: {
    ...typography.captionMedium,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    fontSize: 11,
    marginBottom: spacing.md,
    fontFamily: 'Poppins_600SemiBold',
  },
  symptomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  symptomName: {
    ...typography.caption,
    color: colors.textSecondary,
    width: 80,
  },
  barTrack: {
    flex: 1,
    height: 8,
    backgroundColor: 'rgba(201,110,139,0.1)',
    borderRadius: radius.pill,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: radius.pill,
  },
  symptomCount: {
    ...typography.label,
    color: colors.textLight,
    width: 24,
    textAlign: 'right',
  },
});

