import React from 'react';
import { View, StyleSheet, Dimensions, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

// Floral decoration using pure React Native (emoji + styled views to match Figma aesthetic)
const FloralElement = ({
  top,
  left,
  size,
  opacity,
  emoji,
}: {
  top: number;
  left: number;
  size: number;
  opacity: number;
  emoji: string;
}) => (
  <Text
    style={{
      position: 'absolute',
      top,
      left,
      fontSize: size,
      opacity,
      transform: [{ rotate: `${(left % 360)}deg` }],
    }}
  >
    {emoji}
  </Text>
);

export const FloralBackground: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#FDE8F0', '#FFF0F5', '#FFF8FB', '#FFFAFC']}
        style={StyleSheet.absoluteFillObject}
        start={{ x: 0.2, y: 0 }}
        end={{ x: 0.8, y: 1 }}
      />

      {/* Top right floral cluster */}
      <FloralElement top={-10} left={width - 80} size={60} opacity={0.25} emoji="🌸" />
      <FloralElement top={30} left={width - 50} size={40} opacity={0.18} emoji="🌺" />
      <FloralElement top={10} left={width - 140} size={35} opacity={0.15} emoji="🌸" />
      <FloralElement top={60} left={width - 100} size={28} opacity={0.2} emoji="🦋" />
      <FloralElement top={80} left={width - 160} size={22} opacity={0.12} emoji="🦋" />

      {/* Center floral */}
      <FloralElement top={height * 0.25} left={width * 0.3} size={80} opacity={0.3} emoji="🌸" />
      <FloralElement top={height * 0.28} left={width * 0.1} size={50} opacity={0.2} emoji="🌺" />
      <FloralElement top={height * 0.35} left={width * 0.6} size={40} opacity={0.15} emoji="🌸" />
      <FloralElement top={height * 0.2} left={width * 0.55} size={30} opacity={0.18} emoji="🦋" />

      {/* Bottom floral cluster */}
      <FloralElement top={height * 0.7} left={-10} size={70} opacity={0.2} emoji="🌿" />
      <FloralElement top={height * 0.75} left={30} size={50} opacity={0.18} emoji="🌸" />
      <FloralElement top={height * 0.8} left={60} size={35} opacity={0.15} emoji="🌺" />
      <FloralElement top={height * 0.72} left={width - 60} size={55} opacity={0.2} emoji="🌸" />
      <FloralElement top={height * 0.78} left={width - 90} size={35} opacity={0.15} emoji="🌿" />
      <FloralElement top={height * 0.85} left={width * 0.4} size={40} opacity={0.18} emoji="🌸" />
      <FloralElement top={height * 0.65} left={width * 0.7} size={28} opacity={0.12} emoji="🦋" />
      <FloralElement top={height * 0.9} left={width * 0.2} size={30} opacity={0.12} emoji="🦋" />

      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
});
