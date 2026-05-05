import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography, radius, shadow } from '../theme';
import { healthService } from '../services/healthService';

export const CalendarScreen: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().getDate());
  const [cycleLogs, setCycleLogs] = useState<any[]>([]);
  const [periodDays, setPeriodDays] = useState<number[]>([]);
  
  useEffect(() => {
    const fetchCycles = async () => {
      try {
        const data = await healthService.getUserCycles();
        setCycleLogs(data);
        
        // Extract days for current month (assuming May 2024 for demo match)
        const days: number[] = [];
        data.forEach((log: any) => {
          const start = new Date(log.startDate).getDate();
          const end = log.endDate ? new Date(log.endDate).getDate() : start + 4;
          for (let i = start; i <= end; i++) days.push(i);
        });
        setPeriodDays(days);
      } catch (error) {
        console.error('Failed to fetch cycles:', error);
      }
    };
    fetchCycles();
  }, []);

  // Updated logic for current month (May 2024 for consistency with UI)
  const daysInMonth = 31;
  const startDay = 3; // Wednesday
  const fertileDays = [12, 13, 14, 15, 16];
  const ovulationDay = 14;

  const renderCalendar = () => {
    const days = [];
    const weekdays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

    // Weekday headers
    const headers = weekdays.map((day, index) => (
      <View key={`header-${index}`} style={styles.dayBox}>
        <Text style={styles.weekdayText}>{day}</Text>
      </View>
    ));

    // Empty boxes for start offset
    for (let i = 0; i < startDay; i++) {
      days.push(<View key={`empty-${i}`} style={styles.dayBox} />);
    }

    // Days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      const isPeriod = periodDays.includes(i);
      const isFertile = fertileDays.includes(i);
      const isOvulation = i === ovulationDay;
      const isSelected = i === selectedDate;

      days.push(
        <TouchableOpacity
          key={`day-${i}`}
          style={[
            styles.dayBox,
            isSelected && styles.selectedDay,
            isPeriod && styles.periodDay,
            isFertile && !isPeriod && styles.fertileDay,
          ]}
          onPress={() => setSelectedDate(i)}
        >
          <Text
            style={[
              styles.dayText,
              isSelected && styles.selectedDayText,
              isPeriod && styles.periodDayText,
              isFertile && !isPeriod && styles.fertileDayText,
            ]}
          >
            {i}
          </Text>
          {isOvulation && <View style={styles.ovulationDot} />}
        </TouchableOpacity>
      );
    }

    return (
      <View style={styles.calendarGrid}>
        {headers}
        {days}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.title}>Cycle Calendar</Text>
        <TouchableOpacity style={styles.monthSelector}>
          <Text style={styles.monthText}>May 2024</Text>
          <Text style={styles.chevron}>▼</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.calendarCard}>
          {renderCalendar()}
        </View>

        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: colors.primary }]} />
            <Text style={styles.legendText}>Period</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#E1BEE7' }]} />
            <Text style={styles.legendText}>Fertile Window</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: colors.purple, borderRadius: 2 }]} />
            <Text style={styles.legendText}>Ovulation</Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Day {selectedDate} Analysis</Text>
          <Text style={styles.infoText}>
            {periodDays.includes(selectedDate)
              ? "You are currently in your menstrual phase. It's a great time for self-care, warm baths, and rest. 🍵"
              : fertileDays.includes(selectedDate)
              ? "You are in your fertile window. Your energy levels might be higher today! 🌸"
              : "A steady day in your cycle. Focus on maintaining a balanced routine and staying hydrated. 💧"}
          </Text>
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
  header: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    ...typography.heading3,
    color: colors.textPrimary,
  },
  monthSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    ...shadow.sm,
  },
  monthText: {
    ...typography.labelMedium,
    color: colors.textPrimary,
    marginRight: 4,
  },
  chevron: {
    fontSize: 10,
    color: colors.textLight,
  },
  container: {
    paddingHorizontal: spacing.base,
    paddingBottom: spacing.xl,
  },
  calendarCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: radius.xxl,
    padding: spacing.base,
    ...shadow.md,
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayBox: {
    width: '14.28%',
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  weekdayText: {
    ...typography.label,
    color: colors.textLight,
    fontSize: 12,
  },
  dayText: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
    fontSize: 15,
  },
  periodDay: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
  },
  periodDayText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  fertileDay: {
    backgroundColor: 'rgba(155, 114, 170, 0.15)',
    borderRadius: radius.md,
  },
  fertileDayText: {
    color: colors.purple,
    fontWeight: '600',
  },
  selectedDay: {
    borderWidth: 2,
    borderColor: colors.purple,
    borderRadius: radius.md,
  },
  selectedDayText: {
    color: colors.purple,
    fontWeight: '700',
  },
  ovulationDot: {
    position: 'absolute',
    bottom: 6,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.purple,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: spacing.xl,
    marginBottom: spacing.xl,
    paddingHorizontal: spacing.sm,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  legendText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontSize: 11,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: radius.xl,
    padding: spacing.lg,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
    ...shadow.sm,
  },
  infoTitle: {
    ...typography.captionMedium,
    color: colors.textPrimary,
    marginBottom: 6,
  },
  infoText: {
    ...typography.body,
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 20,
  },
});
