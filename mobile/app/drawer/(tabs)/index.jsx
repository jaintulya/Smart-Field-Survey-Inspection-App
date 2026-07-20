import { useCallback, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, RefreshControl, Pressable } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { colors, spacing, radius, typography } from '@/constants/theme';
import { useSurvey } from '@/store/SurveyContext';
import { Avatar } from '@/components/Avatar';
import { SurveyCard } from '@/components/SurveyCard';
import { SectionTitle } from '@/components/SectionTitle';
import { EmptyState } from '@/components/EmptyState';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return { text: 'Good Morning', emoji: '☀️' };
  if (h < 17) return { text: 'Good Afternoon', emoji: '🌤' };
  return { text: 'Good Evening', emoji: '🌙' };
}

function QuickActionCard({ label, icon, bg, iconColor, labelColor, onPress }) {
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      style={[animStyle, styles.actionCard]}
      onPress={onPress}
      onPressIn={() => { scale.value = withSpring(0.94, { damping: 14, stiffness: 350 }); }}
      onPressOut={() => { scale.value = withSpring(1, { damping: 12, stiffness: 250 }); }}
    >
      <View style={[styles.actionGradient, { backgroundColor: bg }]}>
        <View style={[styles.actionIcon, { backgroundColor: iconColor + '1A' }]}>
          <Ionicons name={icon} size={22} color={iconColor} />
        </View>
        <Text style={[styles.actionLabel, { color: labelColor }]}>{label}</Text>
        <View style={styles.actionArrow}>
          <Ionicons name="arrow-forward-outline" size={14} color={iconColor + '80'} />
        </View>
      </View>
    </AnimatedPressable>
  );
}

function StatCard({ label, value, icon, color, bg }) {
  return (
    <View style={styles.statCard}>
      <View style={[styles.statIconWrap, { backgroundColor: bg }]}>
        <Ionicons name={icon} size={16} color={color} />
      </View>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export default function Dashboard() {
  const router = useRouter();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { surveys, profilePicture, profileName } = useSurvey();
  const [refreshing, setRefreshing] = useState(false);
  const greeting = getGreeting();

  useFocusEffect(useCallback(() => {}, []));

  const total = surveys.length;
  const submitted = surveys.filter(s => s.submitted).length;
  const pending = total - submitted;
  const highPriority = surveys.filter(s => s.priority === 'High').length;

  const stats = [
    { label: 'Total',     value: total,        icon: 'clipboard-outline',       color: colors.primary, bg: colors.primaryBg },
    { label: 'Done',      value: submitted,    icon: 'checkmark-circle-outline', color: colors.violet,  bg: colors.violetBg },
    { label: 'Pending',   value: pending,      icon: 'time-outline',            color: colors.amber,   bg: colors.amberBg },
    { label: 'High Risk', value: highPriority, icon: 'flag-outline',            color: colors.danger,  bg: colors.dangerBg },
  ];

  const quickActions = [
    { label: 'New Survey', icon: 'clipboard-outline', bg: '#DC6B3E10', iconColor: '#DC6B3E', labelColor: colors.textPrimary, route: '/drawer/new-survey' },
    { label: 'Camera',     icon: 'camera-outline',    bg: '#7C6A9E10', iconColor: '#7C6A9E', labelColor: colors.textPrimary, route: '/drawer/camera?source=dashboard' },
    { label: 'Location',   icon: 'location-outline',  bg: '#C98A2E10', iconColor: '#C98A2E', labelColor: colors.textPrimary, route: '/drawer/location?source=dashboard' },
    { label: 'Contacts',   icon: 'people-outline',    bg: '#5A7D9A10', iconColor: '#5A7D9A', labelColor: colors.textPrimary, route: '/drawer/contacts?source=dashboard' },
  ];

  return (
    <View style={styles.page}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingBottom: 150 }]}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => setRefreshing(false)}
            tintColor={colors.primary}
          />
        }
      >
        {/* ── HERO HEADER ─────────────────────────────────────────────── */}
        <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
          {/* Radial glow bloom behind greeting */}
          <View style={styles.glowBloom} />

          <View style={styles.headerContent}>
            <TouchableOpacity onPress={() => navigation.getParent()?.openDrawer()} activeOpacity={0.7}>
              <View style={{ width: 48, height: 48, borderRadius: 14, backgroundColor: colors.primaryBg, alignItems: 'center', justifyContent: 'center' }}>
                <Ionicons name="grid-outline" size={24} color={colors.primary} />
              </View>
            </TouchableOpacity>

            <View style={styles.greetingWrap}>
              <Text style={styles.greetingSmall}>
                {greeting.text} {greeting.emoji}
              </Text>
              <Text style={styles.greetingName}>{profileName}</Text>
            </View>

            <View style={styles.headerRight}>
              <TouchableOpacity onPress={() => router.push('/drawer/profile')}>
                <Avatar uri={profilePicture || ''} name={profileName} size={42} showBadge />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* ── STAT GRID ──────────────────────────────────────────────── */}
        <View style={styles.statGrid}>
          {stats.map((s, i) => (
            <StatCard key={i} {...s} />
          ))}
        </View>

        {/* ── QUICK ACTIONS ───────────────────────────────────────────── */}
        <SectionTitle title="Quick Actions" />
        <View style={styles.actionsGrid}>
          {quickActions.map((action, i) => (
            <QuickActionCard
              key={i}
              label={action.label}
              icon={action.icon}
              bg={action.bg} iconColor={action.iconColor} labelColor={action.labelColor}
              onPress={() => router.push(action.route)}
            />
          ))}
        </View>

        {/* ── RECENT SURVEYS ──────────────────────────────────────────── */}
        <SectionTitle
          title="Recent Surveys"
          action={
            surveys.length > 0 ? (
              <TouchableOpacity
                onPress={() => router.push('/drawer/history')}
                style={styles.seeAllBtn}
              >
                <Text style={styles.seeAllText}>See All</Text>
                <Ionicons name="chevron-forward" size={14} color={colors.primary} />
              </TouchableOpacity>
            ) : null
          }
        />
        <View style={{ paddingHorizontal: spacing.lg }}>
          {surveys.length === 0 ? (
            <EmptyState
              title="No surveys yet"
              subtitle="Create your first survey to get started"
              action={{ label: 'Create Survey', onPress: () => router.push('/drawer/new-survey') }}
            />
          ) : (
            surveys.slice(0, 3).map((survey, i) => (
              <SurveyCard
                key={i}
                survey={survey}
                onPress={() => router.push(`/drawer/survey-preview?index=${i}`)}
              />
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.canvas },
  content: {},

  // Header
  header: {
    backgroundColor: colors.canvas,
    paddingHorizontal: spacing.lg,
    paddingBottom: 20,
    position: 'relative',
  },
  glowBloom: {
    position: 'absolute',
    top: 0,
    left: -60,
    width: 280,
    height: 180,
    borderRadius: 140,
    backgroundColor: 'rgba(220, 107, 62, 0.07)',
    transform: [{ scaleX: 1.5 }],
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  greetingWrap: { flex: 1 },
  greetingSmall: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textMuted,
    letterSpacing: 0.3,
    marginBottom: 2,
  },
  greetingName: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.textPrimary,
    letterSpacing: -0.5,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  // Stats
  statGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.lg,
    gap: 10,
    marginBottom: spacing.sm,
  },
  statCard: {
    width: '47%',
    backgroundColor: colors.base,
    borderRadius: 14,
    padding: 12,
    paddingVertical: 14,
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: colors.border,
    borderTopWidth: 1.5,
    borderTopColor: 'rgba(255,255,255,0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 2,
  },
  statIconWrap: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: {
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: -0.5,
    lineHeight: 26,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.textMuted,
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },

  // Quick Actions
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.lg,
    gap: 12,
    marginBottom: 4,
  },
  actionCard: {
    width: '47.5%',
    borderRadius: radius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    borderTopWidth: 1.5,
    borderTopColor: 'rgba(255,255,255,0.2)',
  },
  actionGradient: {
    padding: 16,
    height: 100,
    justifyContent: 'space-between',
    position: 'relative',
  },
  actionIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  actionArrow: {
    position: 'absolute',
    bottom: 14,
    right: 14,
  },

  // See All
  seeAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  seeAllText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
  },
});
