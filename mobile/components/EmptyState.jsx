import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, gradients } from '@/constants/theme';
import { PrimaryButton } from './PrimaryButton';

export function EmptyState({ icon, title, subtitle, action }) {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['rgba(0,200,150,0.15)', 'rgba(0,200,150,0.05)']}
        style={styles.iconWrap}
      >
        {icon || <Ionicons name="document-text-outline" size={36} color={colors.primary} />}
      </LinearGradient>
      <Text style={styles.title}>{title}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      {action && (
        <View style={styles.actionWrap}>
          <PrimaryButton title={action.label} onPress={action.onPress} variant="outline" fullWidth={false} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xxxl,
  },
  iconWrap: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(0,200,150,0.2)',
    shadowColor: '#00C896',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: -0.3,
  },
  subtitle: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 22,
  },
  actionWrap: { marginTop: 24 },
});
