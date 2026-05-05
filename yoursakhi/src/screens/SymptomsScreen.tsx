import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  StatusBar,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Tag } from '../components/common/Tag';
import { Button } from '../components/common/Button';
import { IntensityBar } from '../components/symptoms/IntensityBar';
import { Card } from '../components/common/Card';
import { colors, spacing, typography, radius } from '../theme';
import { healthService } from '../services/healthService';

const SYMPTOM_GROUPS: Record<string, string[]> = {
  'Periods Mode': ['Cramps', 'Backpain', 'Headache', 'Fatigue', 'Bloating', 'Nausea'],
  'Emotional': ['Anxiety', 'Mood swings', 'Irritability', 'Low mood'],
  'Physical': ['Breast tenderness', 'Hot flashes', 'Night sweats', 'Joint pain'],
};

export const SymptomsScreen: React.FC = () => {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [intensity, setIntensity] = useState<Intensity | null>(null);
  const [notes, setNotes] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom)
        ? prev.filter((s) => s !== symptom)
        : [...prev, symptom]
    );
  };

  const handleSave = async () => {
    if (selectedSymptoms.length === 0 && !intensity && !notes) {
      Alert.alert('Empty Log', 'Please select at least one symptom or add a note.');
      return;
    }

    setIsSaving(true);
    try {
      await healthService.logDaily({
        symptoms: selectedSymptoms,
        intensity: intensity,
        notes: notes,
      });
      Alert.alert('Success', 'Your symptoms have been logged! 🌸');
    } catch (error) {
      Alert.alert('Error', 'Could not save symptoms. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Today's Symptoms</Text>
        <Text style={styles.subtitle}>What are you experiencing today?</Text>

        {Object.entries(SYMPTOM_GROUPS).map(([group, symptoms]) => (
          <View key={group} style={styles.group}>
            <Text style={styles.groupLabel}>{group}</Text>
            <View style={styles.tagRow}>
              {symptoms.map((symptom) => (
                <Tag
                  key={symptom}
                  label={symptom}
                  selected={selectedSymptoms.includes(symptom)}
                  onPress={() => toggleSymptom(symptom)}
                />
              ))}
            </View>
          </View>
        ))}

        <Card style={styles.intensityCard}>
          <IntensityBar value={intensity} onChange={setIntensity} />
        </Card>

        <Card style={styles.notesCard}>
          <Text style={styles.notesLabel}>Anything else you want to note today?</Text>
          <TextInput
            style={styles.notesInput}
            placeholder="Share what's on your mind..."
            placeholderTextColor={colors.textLight}
            multiline
            numberOfLines={3}
            value={notes}
            onChangeText={setNotes}
          />
        </Card>

        <View style={styles.saveBtn}>
          <Button 
            label={isSaving ? "Saving..." : "Save Symptoms"} 
            onPress={handleSave} 
            variant="primary" 
            disabled={isSaving}
          />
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
  title: {
    ...typography.heading2,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
  },
  group: {
    marginBottom: spacing.lg,
  },
  groupLabel: {
    ...typography.captionMedium,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    fontSize: 11,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginLeft: -spacing.xs,
  },
  intensityCard: {
    marginBottom: spacing.base,
    padding: spacing.base,
  },
  notesCard: {
    marginBottom: spacing.xl,
    padding: spacing.base,
  },
  notesLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  notesInput: {
    ...typography.body,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.sm,
    minHeight: 70,
    textAlignVertical: 'top',
  },
  saveBtn: {
    marginTop: spacing.sm,
  },
});
