import { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { colors, radius } from '@/constants/theme';

export function LoadingSkeleton({ lines = 3, card }) {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.3, duration: 800, useNativeDriver: true }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, []);

  if (card) {
    return (
      <Animated.View style={[styles.card, { opacity }]}>
        <View style={styles.row}>
          <View style={styles.avatar} />
          <View style={{ flex: 1, gap: 8 }}>
            <View style={[styles.line, { width: '60%' }]} />
            <View style={[styles.line, { width: '40%' }]} />
          </View>
        </View>
        <View style={[styles.line, { width: '100%', marginTop: 12 }]} />
        <View style={[styles.line, { width: '80%' }]} />
      </Animated.View>
    );
  }

  return (
    <Animated.View style={{ opacity, gap: 10 }}>
      {Array.from({ length: lines }).map((_, i) => (
        <View key={i} style={[styles.line, { width: `${100 - i * 15}%` }]} />
      ))}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  line: { height: 14, backgroundColor: '#E5E7EB', borderRadius: radius.sm },
  card: { backgroundColor: colors.card, borderRadius: radius.xl, padding: 16, borderWidth: 1, borderColor: colors.border },
  row: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#E5E7EB' },
});
