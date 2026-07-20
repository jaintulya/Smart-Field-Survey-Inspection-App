import { Drawer } from 'expo-router/drawer';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, typography } from '@/constants/theme';
import { useSurvey } from '@/store/SurveyContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const menu = [
  { name: '(tabs)', label: 'Dashboard',  icon: 'grid-outline',      iconActive: 'grid',           color: colors.primary,  bg: colors.primaryBg },
  { name: 'camera',    label: 'Camera',      icon: 'camera-outline',    iconActive: 'camera',         color: colors.violet,   bg: colors.violetBg },
  { name: 'contacts',  label: 'Contacts',    icon: 'people-outline',    iconActive: 'people',         color: colors.sky,      bg: colors.skyBg },
  { name: 'location',  label: 'Location',    icon: 'map-outline',       iconActive: 'map',            color: colors.amber,    bg: colors.amberBg },
  { name: 'clipboard', label: 'Clipboard',   icon: 'clipboard-outline', iconActive: 'clipboard',      color: colors.primary,  bg: colors.primaryBg },
  { name: 'settings',  label: 'Settings',    icon: 'settings-outline',  iconActive: 'settings',       color: colors.textSecondary, bg: 'rgba(107,114,128,0.10)' },
];

function CustomDrawerContent(props) {
  const { profilePicture, profileName, profileRole } = useSurvey();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.drawer, { paddingTop: insets.top }]}>
      {/* Profile Header */}
      <LinearGradient
        colors={['#FFFCF8', '#F5F2EC']}
        style={styles.profileCard}
      >
        <View style={styles.profileAvatarWrap}>
          <LinearGradient
            colors={['#DC6B3E', '#8B6FB8']}
            style={styles.profileRing}
          >
            <View style={styles.profileAvatarInner}>
              {profilePicture ? (
                <Image source={{ uri: profilePicture }} style={styles.profileImage} />
              ) : (
                <LinearGradient colors={['#DC6B3E', '#5A99C4']} style={styles.profilePlaceholder}>
                  <Text style={styles.profileInitials}>TJ</Text>
                </LinearGradient>
              )}
            </View>
          </LinearGradient>
          <View style={styles.onlineBadge} />
        </View>
        <Text style={styles.profileName}>{profileName}</Text>
        <View style={styles.profileRoleRow}>
          <View style={styles.roleDot} />
          <Text style={styles.profileRole}>{profileRole}</Text>
        </View>
      </LinearGradient>

      <View style={styles.divider} />

      {/* Menu */}
      <View style={styles.menu}>
        {menu.map((item) => {
          const focused = props.state.routeNames[props.state.index] === item.name;
          return (
            <TouchableOpacity
              key={item.name}
              style={[styles.menuItem, focused && { backgroundColor: `${item.color}12`, borderColor: item.color }]}
              onPress={() => props.navigation.navigate(item.name)}
              activeOpacity={0.7}
            >
              {focused && <View style={[styles.menuAccentBar, { backgroundColor: item.color }]} />}
              <View style={[styles.menuIconWrap, focused && { backgroundColor: item.bg }]}>
                <Ionicons
                  name={focused ? item.iconActive : item.icon}
                  size={19}
                  color={focused ? item.color : colors.textSecondary}
                />
              </View>
              <Text style={[styles.menuLabel, focused && { color: item.color, fontWeight: '700' }]}>
                {item.label}
              </Text>
              {focused && <Ionicons name="chevron-forward" size={14} color={item.color} />}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Bottom */}
      <View style={styles.drawerFooter}>
        <View style={styles.divider} />
        <Text style={styles.version}>Smart Field Survey · v1.0.0</Text>
      </View>
    </View>
  );
}

export default function DrawerLayout() {
  return (
    <Drawer
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          width: 288,
          backgroundColor: 'transparent',
          borderTopRightRadius: 28,
          borderBottomRightRadius: 28,
          overflow: 'hidden',
        },
        drawerType: 'front',
        overlayColor: 'rgba(0,0,0,0.35)',
      }}
    >
      <Drawer.Screen name="(tabs)" />
      <Drawer.Screen name="camera" />
      <Drawer.Screen name="contacts" />
      <Drawer.Screen name="location" />
      <Drawer.Screen name="clipboard" />
      <Drawer.Screen name="settings" />
      <Drawer.Screen name="survey-preview" />
      <Drawer.Screen name="survey-edit" />
    </Drawer>
  );
}

const styles = StyleSheet.create({
  drawer: {
    flex: 1,
    backgroundColor: colors.canvas,
  },
  profileCard: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  profileAvatarWrap: {
    position: 'relative',
    marginBottom: 12,
    alignSelf: 'flex-start',
  },
  profileRing: {
    width: 72,
    height: 72,
    borderRadius: 36,
    padding: 2.5,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  profileAvatarInner: {
    width: 67,
    height: 67,
    borderRadius: 33.5,
    overflow: 'hidden',
    backgroundColor: colors.base,
  },
  profileImage: { width: 67, height: 67, borderRadius: 33.5 },
  profilePlaceholder: {
    width: 67,
    height: 67,
    borderRadius: 33.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInitials: { color: '#FFF', fontSize: 26, fontWeight: '800' },
  onlineBadge: {
    position: 'absolute',
    right: 2,
    bottom: 2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.primary,
    borderWidth: 2.5,
    borderColor: colors.canvas,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 4,
    elevation: 4,
  },
  profileName: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.textPrimary,
    letterSpacing: -0.3,
    marginBottom: 4,
  },
  profileRoleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  roleDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
  },
  profileRole: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.divider,
    marginHorizontal: spacing.md,
    marginVertical: 8,
  },
  menu: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 4,
    gap: 2,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    paddingHorizontal: 12,
    borderRadius: 14,
    position: 'relative',
    gap: 12,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  menuAccentBar: {
    position: 'absolute',
    left: 0,
    top: 14,
    bottom: 14,
    width: 3,
    borderRadius: 2,
  },
  menuIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.textSecondary,
    flex: 1,
  },
  drawerFooter: {
    paddingHorizontal: spacing.md,
    paddingBottom: 32,
  },
  version: {
    fontSize: 11,
    fontWeight: '500',
    color: colors.textMuted,
    textAlign: 'center',
    paddingTop: 12,
    letterSpacing: 0.3,
  },
});
