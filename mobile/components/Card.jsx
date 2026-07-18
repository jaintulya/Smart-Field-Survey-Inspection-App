import { View, StyleSheet, Pressable } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { colors, radius, shadows } from '@/constants/theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function Card({ children, style, glass, padded = true, pressable, onPress, glow, accent }) {
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const content = (
    <View style={[
      styles.card,
      glass && styles.glass,
      glow && styles.glow,
      accent && { borderLeftWidth: 3, borderLeftColor: accent },
      padded && { padding: 20 },
      style,
    ]}>
      {children}
    </View>
  );

  if (pressable || onPress) {
    return (
      <AnimatedPressable
        style={animStyle}
        onPress={onPress}
        onPressIn={() => { scale.value = withSpring(0.975, { damping: 15, stiffness: 300 }); }}
        onPressOut={() => { scale.value = withSpring(1, { damping: 12, stiffness: 250 }); }}
      >
        {content}
      </AnimatedPressable>
    );
  }
  return content;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.base,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.md,
  },
  glass: {
    backgroundColor: '#1E293B',
    borderColor: 'rgba(255,255,255,0.08)',
  },
  glow: {
    shadowColor: '#00C896',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 6,
  },
});
