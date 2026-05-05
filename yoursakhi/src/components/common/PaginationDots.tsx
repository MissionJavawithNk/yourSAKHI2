import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors, radius } from '../../theme';

interface PaginationDotsProps {
  total: number;
  current: number;
}

export const PaginationDots: React.FC<PaginationDotsProps> = ({ total, current }) => {
  return (
    <View style={styles.container}>
      {Array.from({ length: total }).map((_, index) => (
        <View
          key={index}
          style={[
            styles.dot,
            index === current ? styles.activeDot : styles.inactiveDot,
          ]}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  dot: {
    borderRadius: radius.pill,
  },
  activeDot: {
    width: 20,
    height: 6,
    backgroundColor: colors.primary,
  },
  inactiveDot: {
    width: 6,
    height: 6,
    backgroundColor: 'rgba(201,110,139,0.3)',
  },
});
