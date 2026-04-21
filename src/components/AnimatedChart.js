import React, { useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withSpring 
} from 'react-native-reanimated';
import { colors } from '../theme/colors';

export default function AnimatedChart({ spent, budget = 1000 }) {
  const progressRatio = Math.min(spent / budget, 1);
  const widthAnim = useSharedValue(0);

  useEffect(() => {
    widthAnim.value = withSpring(progressRatio * 100, {
      damping: 10,
      stiffness: 80,
    });
  }, [progressRatio]);

  const animatedBarStyle = useAnimatedStyle(() => {
    return {
      width: `${widthAnim.value}%`,
      backgroundColor: progressRatio > 0.8 ? colors.danger : colors.primary,
    };
  });

  return (
    <View style={styles.container}>
     <View style={styles.header}>
       <Text style={styles.title}>Budget Overview</Text>
       <Text style={styles.subtitle}>${spent.toFixed(2)} / ${budget.toFixed(2)}</Text>
     </View>
     <View style={styles.track}>
       <Animated.View style={[styles.bar, animatedBarStyle]} />
     </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    padding: 20,
    borderRadius: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: colors.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  title: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  subtitle: {
    color: colors.text,
    fontWeight: 'bold',
    fontSize: 14,
  },
  track: {
    height: 12,
    backgroundColor: colors.inputBackground,
    borderRadius: 6,
    overflow: 'hidden',
  },
  bar: {
    height: '100%',
    borderRadius: 6,
  }
});
