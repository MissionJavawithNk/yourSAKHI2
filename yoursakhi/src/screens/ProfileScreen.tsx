import React, { useState } from 'react';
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
import { Toggle } from '../components/common/Toggle';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { colors, spacing, typography, radius } from '../theme';

interface ProfileScreenProps {
  healthMode: 'periods' | 'pcod' | 'menopause';
  userName?: string;
  navigation?: any;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  healthMode,
  userName = 'Naina',
  navigation,
}) => {
  const [appLock, setAppLock] = useState(false);
  const [biometric, setBiometric] = useState(true);

  const modeLabel: Record<string, string> = {
    periods: 'Periods Mode',
    pcod: 'PCOD Mode',
    menopause: 'Menopause Mode',
  };

  const ProfileSection = ({
    title,
    children,
  }: {
    title: string;
    children: React.ReactNode;
  }) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Card style={styles.sectionCard}>{children}</Card>
    </View>
  );

  const ProfileRow = ({
    icon,
    label,
    value,
    onPress,
    showArrow = true,
  }: {
    icon: keyof typeof Ionicons.glyphMap;
    label: string;
    value?: string;
    onPress?: () => void;
    showArrow?: boolean;
  }) => (
    <TouchableOpacity
      style={styles.row}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.iconContainer}>
        <Ionicons name={icon} size={18} color={colors.primary} />
      </View>
      <Text style={styles.rowLabel}>{label}</Text>
      {value && <Text style={styles.rowValue}>{value}</Text>}
      {showArrow && <Ionicons name="chevron-forward" size={18} color={colors.textLight} />}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation?.goBack()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My Profile</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Avatar */}
        <View style={styles.avatarArea}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={40} color={colors.primary} />
          </View>
          <Text style={styles.greeting}>{userName}</Text>
          <View style={styles.modeBadge}>
            <Text style={styles.modeBadgeText}>{modeLabel[healthMode]}</Text>
          </View>
        </View>

        {/* Health Settings */}
        <ProfileSection title="Health Settings">
          <ProfileRow icon="heart-outline" label="Change health mode" />
          <View style={styles.rowDivider} />
          <ProfileRow icon="settings-outline" label="Period settings" />
        </ProfileSection>

        {/* Privacy & Security */}
        <ProfileSection title="Privacy and Security">
          <View style={styles.row}>
            <View style={styles.iconContainer}>
              <Ionicons name="lock-closed-outline" size={18} color={colors.primary} />
            </View>
            <Text style={styles.rowLabel}>App lock (PIN only)</Text>
            <Toggle value={appLock} onValueChange={setAppLock} />
          </View>
          <View style={styles.rowDivider} />
          <View style={styles.row}>
            <View style={styles.iconContainer}>
              <Ionicons name="finger-print-outline" size={18} color={colors.primary} />
            </View>
            <Text style={styles.rowLabel}>Use biometric unlock</Text>
            <Toggle value={biometric} onValueChange={setBiometric} />
          </View>
        </ProfileSection>

        {/* App Settings */}
        <ProfileSection title="App Settings">
          <ProfileRow icon="language-outline" label="Language" value="English (India)" />
          <View style={styles.rowDivider} />
          <ProfileRow icon="help-buoy-outline" label="Contact support" />
        </ProfileSection>

        {/* Help & Support */}
        <ProfileSection title="Help & Support">
          <ProfileRow icon="information-circle-outline" label="About yourSAKHI" />
          <View style={styles.rowDivider} />
          <ProfileRow icon="document-text-outline" label="Terms and Privacy Policy" />
        </ProfileSection>

        {/* Sign out */}
        <View style={styles.signOut}>
          <Button label="Sign Out" onPress={() => {}} variant="outline" />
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
    paddingTop: spacing.md,
    paddingBottom: Platform.OS === 'ios' ? 40 : 60,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  headerTitle: {
    ...typography.subheading,
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 18,
  },
  backBtn: {
    padding: spacing.xs,
  },
  avatarArea: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: 'rgba(201,110,139,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(201,110,139,0.2)',
  },
  greeting: {
    ...typography.heading3,
    color: colors.textPrimary,
    marginBottom: 4,
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 22,
  },
  modeBadge: {
    backgroundColor: 'rgba(201,110,139,0.1)',
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  modeBadgeText: {
    ...typography.label,
    color: colors.primary,
    fontSize: 12,
    fontFamily: 'Poppins_600SemiBold',
  },
  section: {
    marginBottom: spacing.base,
  },
  sectionTitle: {
    ...typography.captionMedium,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    fontSize: 11,
    marginBottom: spacing.sm,
    fontFamily: 'Poppins_600SemiBold',
  },
  sectionCard: {
    padding: 0,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(201,110,139,0.05)',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.base,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: 'rgba(201,110,139,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  rowLabel: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
    flex: 1,
    fontSize: 14,
    fontFamily: 'Poppins_500Medium',
  },
  rowValue: {
    ...typography.caption,
    color: colors.textSecondary,
    marginRight: spacing.xs,
  },
  rowDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginLeft: spacing.base + 32 + spacing.md,
  },
  signOut: {
    marginTop: spacing.base,
    marginBottom: spacing.xl,
  },
});

