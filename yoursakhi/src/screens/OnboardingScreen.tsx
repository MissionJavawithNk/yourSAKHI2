import React, { useState, useRef } from 'react';
import { View, FlatList, Dimensions, StyleSheet } from 'react-native';
import { OnboardingSlide } from '../components/onboarding/OnboardingSlide';

const { width } = Dimensions.get('window');

const slides = [
  {
    key: 'slide1',
    title: 'Understand your\nbody better',
    subtitle:
      'Access a library of articles and resources on Period, Menopause and PCOS curated for you.',
    primaryLabel: 'Continue',
    skipLabel: 'Skip',
  },
  {
    key: 'slide2',
    title: 'Track how\nyou feel',
    subtitle: 'Log your daily symptoms, moods and energy level.',
    primaryLabel: 'Continue',
    skipLabel: 'Skip',
  },
  {
    key: 'slide3',
    title: 'Private, safe and\njudgement-free',
    subtitle: 'Your data is encrypted and kept completely confidential.',
    primaryLabel: 'Get started',
    skipLabel: 'Skip',
  },
];

interface OnboardingScreenProps {
  onComplete: () => void;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const listRef = useRef<FlatList>(null);

  const goNext = () => {
    if (currentIndex < slides.length - 1) {
      const next = currentIndex + 1;
      listRef.current?.scrollToIndex({ index: next, animated: true });
      setCurrentIndex(next);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={listRef}
        data={slides}
        keyExtractor={(item) => item.key}
        horizontal
        pagingEnabled
        scrollEnabled={false}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <View style={{ width }}>
            <OnboardingSlide
              title={item.title}
              subtitle={item.subtitle}
              currentPage={index}
              totalPages={slides.length}
              primaryLabel={item.primaryLabel}
              onPrimary={goNext}
              onSkip={handleSkip}
              skipLabel={item.skipLabel}
            />
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
