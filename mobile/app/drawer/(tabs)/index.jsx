import { useCallback, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, RefreshControl, Pressable } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { colors, spacing, radius, typography, gradients } from '@/constants/theme';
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

function QuickActionCard({ label, icon, gradient, onPress }) {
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
      <LinearGradient
        colors={gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.actionGradient}
      >
        {/* Decorative circle top-right */}
        <View style={styles.decorCircle} />
        <View style={styles.actionIcon}>
          <Ionicons name={icon} size={26} color="rgba(255,255,255,0.95)" />
        </View>
        <Text style={styles.actionLabel}>{label}</Text>
        <View style={styles.actionArrow}>
          <Ionicons name="arrow-up-outline" size={14} color="rgba(255,255,255,0.5)" style={{ transform: [{ rotate: '45deg' }] }} />
        </View>
      </LinearGradient>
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
  const { surveys, profilePicture } = useSurvey();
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
    { label: 'New Survey', icon: 'clipboard-outline', gradient: gradients.qaSurvey,   route: '/drawer/new-survey' },
    { label: 'Camera',     icon: 'camera-outline',    gradient: gradients.qaCamera,   route: '/drawer/camera?source=dashboard' },
    { label: 'Location',   icon: 'location-outline',  gradient: gradients.qaLocation, route: '/drawer/location?source=dashboard' },
    { label: 'Contacts',   icon: 'people-outline',    gradient: gradients.qaContacts, route: '/drawer/contacts?source=dashboard' },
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
            <TouchableOpacity
              onPress={() => navigation.getParent()?.openDrawer()}
              style={styles.menuBtn}
            >
              <Ionicons name="menu-outline" size={22} color={colors.textPrimary} />
            </TouchableOpacity>

            <View style={styles.greetingWrap}>
              <Text style={styles.greetingSmall}>
                {greeting.text} {greeting.emoji}
              </Text>
              <Text style={styles.greetingName}>Tulya Jain</Text>
            </View>

            <View style={styles.headerRight}>
              <TouchableOpacity style={styles.bellBtn}>
                <Ionicons name="notifications-outline" size={20} color={colors.textSecondary} />
                <View style={styles.bellDot} />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => router.push('/drawer/profile')}>
                <Avatar uri={profilePicture || ''} name="Tulya Jain" size={42} showBadge />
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
              gradient={action.gradient}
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
    backgroundColor: 'rgba(0, 200, 150, 0.07)',
    transform: [{ scaleX: 1.5 }],
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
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
  bellBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    position: 'relative',
  },
  bellDot: {
    position: 'absolute',
    top: 9,
    right: 9,
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: colors.danger,
    borderWidth: 1.5,
    borderColor: colors.canvas,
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 8,
  },
  actionGradient: {
    padding: 18,
    height: 110,
    justifyContent: 'space-between',
    position: 'relative',
    overflow: 'hidden',
  },
  decorCircle: {
    position: 'absolute',
    top: -20,
    right: -20,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  actionIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFF',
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
