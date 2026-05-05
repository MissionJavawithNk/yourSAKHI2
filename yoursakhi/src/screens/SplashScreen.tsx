import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  StatusBar,
  Image,
} from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring, 
  withTiming, 
  withDelay, 
  withRepeat, 
  withSequence,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, typography, spacing } from '../theme';

const { width, height } = Dimensions.get('window');

// Image paths from our generated assets
const LOGO_IMG = { uri: 'file:///C:/Users/Naina k/.gemini/antigravity/brain/318336b6-e4c0-4aa2-b77a-45d67eb8253c/yoursakhi_logo_emblem_1777980899801.png' };
const FLORAL_IMG = { uri: 'file:///C:/Users/Naina k/.gemini/antigravity/brain/318336b6-e4c0-4aa2-b77a-45d67eb8253c/yoursakhi_floral_bottom_1777980919874.png' };

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const logoOpacity = useSharedValue(0);
  const logoScale = useSharedValue(0.7);
  const taglineOpacity = useSharedValue(0);
  const floralScale = useSharedValue(1.1);
  const floralTranslateY = useSharedValue(50);
  const floatingY = useSharedValue(0);
  const butterflyRotation = useSharedValue(0);

  useEffect(() => {
    // Floral Background "Growth"
    floralScale.value = withTiming(1, { duration: 2500 });
    floralTranslateY.value = withTiming(0, { duration: 2000 });

    // Logo Animation
    logoOpacity.value = withDelay(400, withTiming(1, { duration: 1000 }));
    logoScale.value = withDelay(400, withSpring(1, { damping: 12 }));

    // Tagline Animation
    taglineOpacity.value = withDelay(1200, withTiming(1, { duration: 1000 }));

    // Floating logo motion
    floatingY.value = withRepeat(
      withSequence(
        withTiming(-12, { duration: 2000 }),
        withTiming(0, { duration: 2000 })
      ),
      -1,
      true
    );

    // Butterfly subtle flutter
    butterflyRotation.value = withRepeat(
      withSequence(
        withTiming(5, { duration: 1500 }),
        withTiming(-5, { duration: 1500 })
      ),
      -1,
      true
    );

    const timeout = setTimeout(onFinish, 4500);
    return () => clearTimeout(timeout);
  }, []);

  const animatedLogoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }, { translateY: floatingY.value }],
  }));

  const animatedTaglineStyle = useAnimatedStyle(() => ({
    opacity: taglineOpacity.value,
  }));

  const animatedFloralStyle = useAnimatedStyle(() => ({
    transform: [{ scale: floralScale.value }, { translateY: floralTranslateY.value }],
  }));

  const animatedButterflyStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${butterflyRotation.value}deg` }, { translateY: floatingY.value * 0.5 }],
  }));

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      {/* Soft background gradient */}
      <View style={StyleSheet.absoluteFillObject}>
        <View style={{ flex: 1, backgroundColor: '#FFFFFF' }} />
      </View>

      {/* Floral Pattern from the image */}
      <Animated.View style={[styles.floralContainer, animatedFloralStyle]}>
        <Image 
          source={FLORAL_IMG} 
          style={styles.floralImage} 
          resizeMode="contain" 
        />
      </Animated.View>

      {/* Logo Area */}
      <Animated.View style={[styles.logoArea, animatedLogoStyle]}>
        <View style={styles.logoCircle}>
          <Image source={LOGO_IMG} style={styles.logoImage} />
        </View>
        <Text style={styles.appName}>yourSAKHI</Text>
        <Animated.Text style={[styles.tagline, animatedTaglineStyle]}>
          Your health, your space
        </Animated.Text>
      </Animated.View>

      {/* Butterfly from the image */}
      <Animated.View style={[styles.butterflyPos, animatedButterflyStyle]}>
        <Text style={{ fontSize: 30, opacity: 0.2 }}>🦋</Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  floralContainer: {
    position: 'absolute',
    bottom: -spacing.xl,
    width: width,
    height: height * 0.5,
    opacity: 0.6,
  },
  floralImage: {
    width: '100%',
    height: '100%',
  },
  logoArea: {
    alignItems: 'center',
    zIndex: 10,
    marginTop: -height * 0.1,
  },
  logoCircle: {
    width: 220,
    height: 220,
    borderRadius: 110,
    overflow: 'hidden',
    marginBottom: spacing.lg,
  },
  logoImage: {
    width: '100%',
    height: '100%',
  },
  appName: {
    ...typography.hero,
    color: '#4A3E5D', // Dark purple from the image
    fontSize: 34,
    letterSpacing: 0.5,
    fontFamily: 'Poppins_600SemiBold',
  },
  tagline: {
    ...typography.body,
    color: '#7C7289', // Muted gray-purple
    fontSize: 18,
    marginTop: spacing.xs,
    fontFamily: 'Poppins_400Regular',
  },
  butterflyPos: {
    position: 'absolute',
    top: height * 0.62,
    right: width * 0.1,
  },
});
