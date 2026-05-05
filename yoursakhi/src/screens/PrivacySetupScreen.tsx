import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Toggle } from '../components/common/Toggle';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { colors, spacing, typography, radius, shadow } from '../theme';

interface PrivacySetupScreenProps {
  onSecure: () => void;
  onSkip: () => void;
}

export const PrivacySetupScreen: React.FC<PrivacySetupScreenProps> = ({
  onSecure,
  onSkip,
}) => {
  const [appLock, setAppLock] = useState(false);
  const [biometric, setBiometric] = useState(true);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Heart illustration area */}
        <View style={styles.illustrationArea}>
          <LinearGradient
            colors={['#FFD6E8', '#FFB3CC', '#FF8FAF']}
            style={styles.heartContainer}
            start={{ x: 0.2, y: 0 }}
            end={{ x: 0.8, y: 1 }}
          >
            <Text style={styles.heartEmoji}>🛡️</Text>
            <View style={styles.heartDecor}>
              <Text style={styles.heartInner}>❤️</Text>
            </View>
          </LinearGradient>
        </View>

        {/* Text */}
        <Text style={styles.title}>Keep your data safe</Text>
        <Text style={styles.subtitle}>
          Your personal information is encrypted{'\n'}and protected
        </Text>

        {/* Toggle options */}
        <View style={styles.togglesContainer}>
          <Card style={styles.toggleCard}>
            <View style={styles.toggleRow}>
              <Text style={styles.toggleLabel}>App Lock (PIN)</Text>
              <Toggle value={appLock} onValueChange={setAppLock} />
            </View>
          </Card>

          <Card style={styles.toggleCard}>
            <View style={styles.toggleRow}>
              <Text style={styles.toggleLabel}>Biometric Lock (FaceID)</Text>
              <Toggle value={biometric} onValueChange={setBiometric} />
            </View>
          </Card>
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <Button label="Secure data" onPress={onSecure} variant="primary" />
          <Button
            label="Skip for now"
            onPress={onSkip}
            variant="text"
            style={{ marginTop: spacing.sm }}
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
    paddingBottom: spacing.xl,
    alignItems: 'center',
  },
  illustrationArea: {
    marginBottom: spacing.xxl,
    alignItems: 'center',
  },
  heartContainer: {
    width: 160,
    height: 160,
    borderRadius: 80,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    ...shadow.lg,
  },
  heartEmoji: {
    fontSize: 70,
  },
  heartDecor: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 16,
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartInner: {
    fontSize: 16,
  },
  title: {
    ...typography.heading1,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xxl,
    lineHeight: 24,
  },
  togglesContainer: {
    width: '100%',
    gap: spacing.md,
    marginBottom: spacing.xxl,
  },
  toggleCard: {
    width: '100%',
    padding: spacing.base,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  toggleLabel: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
  },
  actions: {
    width: '100%',
    alignItems: 'center',
    gap: spacing.sm,
  },
});
