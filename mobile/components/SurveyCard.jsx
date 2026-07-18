import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { colors, radius, spacing, typography } from '@/constants/theme';
import { PriorityChip, StatusChip } from './Badge';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const priorityAccent = { High: colors.danger, Medium: colors.amber, Low: colors.primary };

export function SurveyCard({ survey, onPress }) {
  const scale = useSharedValue(1);
  const accentColor = priorityAccent[survey.priority] || colors.primary;

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      style={[animStyle, styles.card]}
      onPress={onPress}
      onPressIn={() => { scale.value = withSpring(0.975, { damping: 15, stiffness: 350 }); }}
      onPressOut={() => { scale.value = withSpring(1, { damping: 12, stiffness: 250 }); }}
    >
      {/* Priority accent bar */}
      <View style={[styles.accentBar, { backgroundColor: accentColor }]} />

      <View style={styles.body}>
        <View style={styles.top}>
          <View style={styles.topLeft}>
            <Text style={styles.site} numberOfLines={1}>{survey.site}</Text>
            <Text style={styles.client} numberOfLines={1}>{survey.client}</Text>
          </View>
          <View style={styles.topRight}>
            <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
          </View>
        </View>

        <View style={styles.chips}>
          <PriorityChip priority={survey.priority} />
          <StatusChip submitted={survey.submitted} />
        </View>

        <View style={styles.meta}>
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={12} color={colors.textMuted} />
            <Text style={styles.metaText}>{survey.date}</Text>
          </View>
          {survey.location && (
            <View style={styles.metaItem}>
              <Ionicons name="location-outline" size={12} color={colors.primary} />
              <Text style={[styles.metaText, { color: colors.primary }]}>
                {survey.location.lat.toFixed(3)}, {survey.location.lng.toFixed(3)}
              </Text>
            </View>
          )}
          {survey.photo ? (
            <View style={styles.metaItem}>
              <Ionicons name="image-outline" size={12} color={colors.sky} />
              <Text style={[styles.metaText, { color: colors.sky }]}>Photo</Text>
            </View>
          ) : null}
        </View>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.base,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 12,
    flexDirection: 'row',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 4,
  },
  accentBar: {
    width: 4,
    borderTopLeftRadius: radius.xl,
    borderBottomLeftRadius: radius.xl,
  },
  body: {
    flex: 1,
    padding: 16,
    gap: 8,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  topLeft: { flex: 1, gap: 2 },
  topRight: { paddingTop: 2 },
  site: { ...typography.bodyBold, color: colors.textPrimary },
  client: { ...typography.caption, color: colors.textSecondary },
  chips: { flexDirection: 'row', gap: 6 },
  meta: { flexDirection: 'row', gap: 12, flexWrap: 'wrap' },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { ...typography.small, color: colors.textMuted },
});
