import { useState, useRef } from 'react';
import { View, TextInput, Text, StyleSheet, Animated } from 'react-native';
import { colors, radius, spacing } from '@/constants/theme';

export function Input({ label, value, onChangeText, placeholder, multiline, error, keyboardType, style, right }) {
  const [focused, setFocused] = useState(false);
  const anim = useRef(new Animated.Value(value ? 1 : 0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  function handleFocus() {
    setFocused(true);
    Animated.parallel([
      Animated.timing(anim, { toValue: 1, duration: 180, useNativeDriver: false }),
      Animated.timing(glowAnim, { toValue: 1, duration: 200, useNativeDriver: false }),
    ]).start();
  }

  function handleBlur() {
    setFocused(false);
    Animated.timing(glowAnim, { toValue: 0, duration: 200, useNativeDriver: false }).start();
    if (!value) Animated.timing(anim, { toValue: 0, duration: 180, useNativeDriver: false }).start();
  }

  const floatStyle = {
    position: 'absolute',
    left: 14,
    top: anim.interpolate({ inputRange: [0, 1], outputRange: [18, 8] }),
    fontSize: anim.interpolate({ inputRange: [0, 1], outputRange: [15, 11] }),
    color: error
      ? colors.danger
      : focused
      ? colors.primary
      : colors.textMuted,
    fontWeight: anim.interpolate({ inputRange: [0, 1], outputRange: ['400', '700'] }),
    letterSpacing: 0.3,
    zIndex: 1,
  };

  const shadowOpacity = glowAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 0.25] });

  return (
    <View style={[styles.wrapper, style]}>
      <Animated.View
        style={[
          styles.inputBox,
          {
            borderColor: error
              ? colors.danger
              : focused
              ? colors.primary
              : colors.border,
            shadowColor: error ? colors.danger : colors.primary,
            shadowOpacity,
            shadowOffset: { width: 0, height: 0 },
            shadowRadius: 12,
          },
        ]}
      >
        <Animated.Text style={floatStyle}>{label}</Animated.Text>
        <TextInput
          style={[styles.input, multiline && styles.multiline]}
          value={value}
          onChangeText={onChangeText}
          placeholder={focused ? placeholder : ''}
          placeholderTextColor={colors.textMuted}
          onFocus={handleFocus}
          onBlur={handleBlur}
          multiline={multiline}
          keyboardType={keyboardType}
        />
        {right}
      </Animated.View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 16 },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 14,
    backgroundColor: colors.surface,
    paddingTop: 22,
    paddingBottom: 10,
    paddingHorizontal: 14,
    minHeight: 58,
    elevation: 0,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: colors.textPrimary,
    padding: 0,
    fontWeight: '400',
  },
  multiline: { minHeight: 88, textAlignVertical: 'top' },
  error: {
    color: colors.danger,
    fontSize: 11,
    fontWeight: '700',
    marginTop: 4,
    marginLeft: 4,
    letterSpacing: 0.3,
  },
});
