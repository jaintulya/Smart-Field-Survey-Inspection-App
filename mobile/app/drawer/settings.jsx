import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '@/constants/theme';
import { Card } from '@/components/Card';

const appSettings = [
  { icon: 'information-circle-outline', label: 'App Version', value: '1.0.0', color: colors.primary, bg: colors.primaryBg },
  { icon: 'person-outline',             label: 'User Account', value: 'Tulya Jain', color: colors.sky, bg: colors.skyBg },
  { icon: 'code-slash-outline',         label: 'Project Name', value: 'Smart Field Survey', color: colors.violet, bg: colors.violetBg },
];

export default function SettingsScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.page}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <TouchableOpacity style={styles.hamburgerBtn} onPress={() => navigation.openDrawer()}>
          <Ionicons name="menu-outline" size={22} color={colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.moduleRow}>
          <View style={[styles.moduleIcon, { backgroundColor: 'rgba(100,116,139,0.12)' }]}>
            <Ionicons name="settings-outline" size={20} color={colors.textSecondary} />
          </View>
          <View>
            <Text style={styles.headerTitle}>Settings</Text>
            <Text style={styles.headerSub}>App details & configuration</Text>
          </View>
        </View>
      </View>

      <View style={styles.body}>
        <Text style={styles.sectionLabel}>APPLICATION META</Text>
        <Card padded={false} style={styles.groupCard}>
          {appSettings.map((item, i) => (
            <TouchableOpacity key={i} activeOpacity={0.7} style={[styles.settingRow, i < appSettings.length - 1 && styles.rowBorder]}>
              <View style={[styles.iconWrap, { backgroundColor: item.bg }]}>
                <Ionicons name={item.icon} size={18} color={item.color} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.settingLabel}>{item.label}</Text>
                <Text style={styles.settingValue}>{item.value}</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
            </TouchableOpacity>
          ))}
        </Card>

        <Text style={styles.footer}>Built with Expo SDK 54 • React Native</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.canvas },
  header: {
    backgroundColor: colors.canvas,
    paddingHorizontal: spacing.lg,
    paddingBottom: 20,
    borderBottomWidth: 1, borderBottomColor: colors.divider,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  hamburgerBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moduleRow: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
  moduleIcon: {
    width: 44, height: 44, borderRadius: 13,
    alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { fontSize: 20, fontWeight: '800', color: colors.textPrimary, letterSpacing: -0.4 },
  headerSub: { fontSize: 12, color: colors.textMuted, marginTop: 2 },

  body: { flex: 1, padding: spacing.lg, paddingTop: 20 },
  sectionLabel: {
    fontSize: 11, fontWeight: '700', color: colors.textMuted,
    letterSpacing: 1, textTransform: 'uppercase', marginBottom: 12,
  },
  groupCard: {
    backgroundColor: colors.base,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 14,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  settingValue: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPrimary,
    marginTop: 4,
  },
  footer: {
    fontSize: 12,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 36,
    fontWeight: '500',
  },
});
