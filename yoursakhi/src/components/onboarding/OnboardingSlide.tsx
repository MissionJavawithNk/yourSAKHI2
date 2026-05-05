import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FloralBackground } from '../common/FloralBackground';
import { Typography } from '../common/Typography';
import { Button } from '../common/Button';
import { PaginationDots } from '../common/PaginationDots';
import { spacing } from '../../theme';

interface OnboardingSlideProps {
  title: string;
  subtitle: string;
  currentPage: number;
  totalPages: number;
  primaryLabel: string;
  onPrimary: () => void;
  onSkip?: () => void;
  skipLabel?: string;
}

export const OnboardingSlide: React.FC<OnboardingSlideProps> = ({
  title,
  subtitle,
  currentPage,
  totalPages,
  primaryLabel,
  onPrimary,
  onSkip,
  skipLabel = 'Skip',
}) => {
  return (
    <FloralBackground>
      <SafeAreaView style={styles.safe}>
        <View style={styles.content}>
          {/* Middle text block */}
          <View style={styles.textBlock}>
            <Typography variant="heading1" align="center" style={styles.title}>
              {title}
            </Typography>
            <Typography
              variant="body"
              align="center"
              style={styles.subtitle}
            >
              {subtitle}
            </Typography>
          </View>

          {/* Bottom action area */}
          <View style={styles.bottomArea}>
            <PaginationDots total={totalPages} current={currentPage} />
            <View style={styles.buttonSpacing} />
            <Button label={primaryLabel} onPress={onPrimary} variant="primary" />
            {onSkip && (
              <Button
                label={skipLabel}
                onPress={onSkip}
                variant="text"
                style={styles.skipButton}
              />
            )}
          </View>
        </View>
      </SafeAreaView>
    </FloralBackground>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.huge,
  },
  textBlock: {
    marginBottom: spacing.xxxl,
    paddingHorizontal: spacing.sm,
  },
  title: {
    marginBottom: spacing.base,
    lineHeight: 44,
  },
  subtitle: {
    opacity: 0.85,
    lineHeight: 26,
  },
  bottomArea: {
    alignItems: 'center',
    marginTop: spacing.xxl,
    paddingBottom: spacing.lg,
  },
  buttonSpacing: {
    height: spacing.xl,
  },
  skipButton: {
    marginTop: spacing.md,
  },
});

