import { View, Text, StyleSheet } from 'react-native';
import { colors, radius } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';

const variants = {
  success: { bg: colors.successBg,  text: colors.primary,  dot: colors.primary },
  warning: { bg: colors.warningBg,  text: colors.amber,    dot: colors.amber },
  danger:  { bg: colors.dangerBg,   text: colors.danger,   dot: colors.danger },
  info:    { bg: colors.skyBg,      text: colors.sky,      dot: colors.sky },
  violet:  { bg: colors.violetBg,   text: colors.violet,   dot: colors.violet },
  default: { bg: 'rgba(100,116,139,0.15)', text: colors.textSecondary, dot: colors.textMuted },
};

export function Badge({ label, variant = 'default', dot, icon }) {
  const v = variants[variant] || variants.default;
  return (
    <View style={[styles.badge, { backgroundColor: v.bg }]}>
      {dot && <View style={[styles.dot, { backgroundColor: v.dot }]} />}
      {icon}
      <Text style={[styles.text, { color: v.text }]}>{label}</Text>
    </View>
  );
}

export function PriorityChip({ priority }) {
  const map = { High: 'danger', Medium: 'warning', Low: 'success' };
  return <Badge label={priority} variant={map[priority] || 'default'} dot />;
}

export function StatusChip({ submitted }) {
  return (
    <Badge
      label={submitted ? 'Submitted' : 'Draft'}
      variant={submitted ? 'success' : 'warning'}
      dot
    />
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  text: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
