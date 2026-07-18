import { View, Text, StyleSheet, ActivityIndicator, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { colors, radius, shadows, gradients, spacing } from '@/constants/theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function PrimaryButton({
  title,
  onPress,
  variant = 'primary',
  icon,
  loading,
  disabled,
  style,
  fullWidth = true,
  size = 'md',
}) {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const heights = { sm: 40, md: 52, lg: 58 };
  const fontSizes = { sm: 13, md: 15, lg: 17 };
  const h = heights[size] || 52;
  const fs = fontSizes[size] || 15;

  const isOutline = variant === 'outline';
  const isGhost = variant === 'ghost';
  const isDanger = variant === 'danger';

  const baseStyle = {
    height: h,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: size === 'sm' ? 16 : 24,
    ...(fullWidth ? { alignSelf: 'stretch' } : {}),
    opacity: disabled ? 0.45 : 1,
  };

  const handlePressIn = () => {
    scale.value = withSpring(0.96, { damping: 15, stiffness: 400 });
    opacity.value = withSpring(0.9, { damping: 15, stiffness: 400 });
  };
  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 12, stiffness: 300 });
    opacity.value = withSpring(1, { damping: 12, stiffness: 300 });
  };

  const content = (
    <>
      {loading ? <ActivityIndicator size="small" color={isOutline ? colors.primary : '#FFF'} /> : icon}
      <Text style={[styles.text, { fontSize: fs, color: isOutline ? colors.primary : isGhost ? colors.primary : '#FFF' }]} numberOfLines={1}>
        {title}
      </Text>
    </>
  );

  if (isOutline || isGhost) {
    return (
      <AnimatedPressable
        style={[animStyle, baseStyle, isOutline && styles.outline, style]}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled || loading}
      >
        {content}
      </AnimatedPressable>
    );
  }

  const gradMap = {
    primary: gradients.primary,
    accent:  gradients.camera,
    danger:  gradients.danger,
  };

  return (
    <AnimatedPressable
      style={[animStyle, isDanger ? shadows.rose : shadows.teal, style]}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || loading}
    >
      <LinearGradient
        colors={isDanger ? gradients.danger : (gradMap[variant] || gradients.primary)}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[baseStyle, { borderRadius: 14 }]}
      >
        {content}
      </LinearGradient>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  text: { fontWeight: '700', letterSpacing: 0.2 },
  outline: {
    borderWidth: 1.5,
    borderColor: colors.primary,
    backgroundColor: colors.primaryBg,
  },
});
