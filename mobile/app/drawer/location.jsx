import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import * as ExpoLocation from 'expo-location';
import * as ExpoClipboard from 'expo-clipboard';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, radius, typography, gradients } from '@/constants/theme';
import { useSurvey } from '@/store/SurveyContext';
import { Card } from '@/components/Card';
import { PrimaryButton } from '@/components/PrimaryButton';
import { MapView, Marker } from '@/components/map-view';

export default function LocationScreen() {
  const router = useRouter();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { source } = useLocalSearchParams();
  const { setDraftAttachment } = useSurvey();
  const [permission, requestPermission] = ExpoLocation.useForegroundPermissions();
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { if (permission?.granted) getLocation(); }, [permission]);

  async function getLocation() {
    setLoading(true);
    try {
      const loc = await ExpoLocation.getCurrentPositionAsync({ accuracy: ExpoLocation.Accuracy.High });
      setLocation(loc);
    } catch {}
    setLoading(false);
  }

  async function copyLocation() {
    if (!location) return;
    const { latitude, longitude } = location.coords;
    await ExpoClipboard.setStringAsync(`Lat: ${latitude.toFixed(6)}, Lng: ${longitude.toFixed(6)}`);
    Alert.alert('Copied!', 'Location coordinates copied to clipboard');
  }

  function handleUseForSurvey() {
    if (!location) return;
    const { latitude, longitude } = location.coords;
    setDraftAttachment('location', { lat: latitude, lng: longitude });
    if (source === 'dashboard') router.replace('/drawer/new-survey');
    else router.back();
  }

  const getAccuracyColor = (acc) => {
    if (!acc) return colors.textMuted;
    if (acc <= 10) return colors.primary;
    if (acc <= 30) return colors.amber;
    return colors.danger;
  };

  if (!permission) return (
    <View style={styles.center}>
      <Text style={styles.centerText}>Checking permissions...</Text>
    </View>
  );

  if (!permission.granted) return (
    <View style={styles.center}>
      <LinearGradient colors={['rgba(245,158,11,0.2)', 'rgba(245,158,11,0.05)']} style={styles.permIcon}>
        <Ionicons name="navigate-outline" size={40} color={colors.amber} />
      </LinearGradient>
      <Text style={styles.permTitle}>Location Access Required</Text>
      <Text style={styles.permSub}>Allow location access to tag your field survey coordinates</Text>
      <View style={{ marginTop: 24, width: '80%' }}>
        <PrimaryButton title="Allow Access" onPress={requestPermission} />
      </View>
    </View>
  );

  return (
    <View style={styles.page}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <TouchableOpacity style={styles.hamburgerBtn} onPress={() => navigation.openDrawer()}>
          <Ionicons name="menu-outline" size={22} color={colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.moduleRow}>
          <View style={[styles.moduleIcon, { backgroundColor: colors.amberBg }]}>
            <Ionicons name="location-outline" size={20} color={colors.amber} />
          </View>
          <View>
            <Text style={styles.headerTitle}>Current Location</Text>
            <Text style={styles.headerSub}>
              {location ? 'GPS signal acquired' : loading ? 'Acquiring signal...' : 'Signal lost'}
            </Text>
          </View>
          {location && (
            <View style={[styles.signalBadge, { backgroundColor: colors.primaryBg }]}>
              <View style={styles.signalDot} />
              <Text style={styles.signalText}>Live</Text>
            </View>
          )}
        </View>
      </View>

      <View style={styles.body}>
        {/* Map */}
        {location && (
          <View style={styles.mapCard}>
            <MapView
              style={styles.map}
              initialRegion={{
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              }}
            >
              <Marker
                coordinate={{ latitude: location.coords.latitude, longitude: location.coords.longitude }}
                title="You are here"
              />
            </MapView>
          </View>
        )}

        {location ? (
          <>
            {/* Coord Cards */}
            <View style={styles.coordRow}>
              <View style={styles.coordCard}>
                <Text style={styles.coordLabel}>LATITUDE</Text>
                <Text style={styles.coordValue}>{location.coords.latitude.toFixed(6)}</Text>
              </View>
              <View style={styles.coordCard}>
                <Text style={styles.coordLabel}>LONGITUDE</Text>
                <Text style={styles.coordValue}>{location.coords.longitude.toFixed(6)}</Text>
              </View>
            </View>

            {/* Accuracy */}
            <View style={styles.accuracyCard}>
              <View style={styles.accuracyLeft}>
                <Ionicons name="radio-outline" size={18} color={getAccuracyColor(location.coords.accuracy)} />
                <Text style={styles.coordLabel}>ACCURACY</Text>
              </View>
              <View style={[styles.accuracyBadge, { backgroundColor: `${getAccuracyColor(location.coords.accuracy)}18` }]}>
                <Text style={[styles.accuracyValue, { color: getAccuracyColor(location.coords.accuracy) }]}>
                  {location.coords.accuracy ? `±${location.coords.accuracy.toFixed(1)} m` : 'N/A'}
                </Text>
              </View>
            </View>

            {/* Actions */}
            <View style={styles.actions}>
              <PrimaryButton
                title="Copy Coordinates"
                onPress={copyLocation}
                variant="outline"
                icon={<Ionicons name="copy-outline" size={18} color={colors.primary} />}
              />
              <PrimaryButton
                title="Refresh Location"
                onPress={getLocation}
                variant="outline"
                icon={<Ionicons name="refresh-outline" size={18} color={colors.primary} />}
                loading={loading}
              />
              <PrimaryButton
                title="Use for Survey"
                onPress={handleUseForSurvey}
                icon={<Ionicons name="checkmark-outline" size={18} color="#FFF" />}
              />
            </View>
          </>
        ) : (
          <View style={styles.center}>
            <Text style={{ fontSize: 15, color: colors.textSecondary }}>
              {loading ? 'Getting your location...' : 'Could not get location'}
            </Text>
            {!loading && (
              <View style={{ marginTop: 16, width: '60%' }}>
                <PrimaryButton title="Retry" onPress={getLocation} variant="outline" />
              </View>
            )}
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.canvas },
  center: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    backgroundColor: colors.canvas, gap: 12, padding: spacing.lg,
  },
  centerText: { fontSize: 15, color: colors.textSecondary },
  permIcon: {
    width: 90, height: 90, borderRadius: 45,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 20,
    borderWidth: 1, borderColor: colors.amberBg,
  },
  permTitle: { fontSize: 22, fontWeight: '800', color: colors.textPrimary, letterSpacing: -0.5 },
  permSub: { fontSize: 14, color: colors.textMuted, textAlign: 'center', lineHeight: 22, marginTop: 6 },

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
  signalBadge: {
    marginLeft: 'auto', flexDirection: 'row', alignItems: 'center', gap: 5,
    paddingHorizontal: 10, paddingVertical: 5, borderRadius: radius.full,
  },
  signalDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.primary },
  signalText: { fontSize: 11, fontWeight: '700', color: colors.primary },

  body: { flex: 1, padding: spacing.lg, gap: 12 },

  mapCard: {
    height: 220, borderRadius: 18, overflow: 'hidden',
    borderWidth: 1, borderColor: colors.border,
  },
  map: { flex: 1 },

  coordRow: { flexDirection: 'row', gap: 12 },
  coordCard: {
    flex: 1,
    backgroundColor: colors.base,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1, borderColor: colors.border,
    gap: 4,
  },
  coordLabel: {
    fontSize: 10, fontWeight: '700', color: colors.textMuted,
    letterSpacing: 0.8, textTransform: 'uppercase',
  },
  coordValue: {
    fontSize: 16, fontWeight: '700', color: colors.textPrimary,
    fontVariant: ['tabular-nums'],
  },

  accuracyCard: {
    backgroundColor: colors.base,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1, borderColor: colors.border,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  accuracyLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  accuracyBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: radius.full },
  accuracyValue: { fontSize: 14, fontWeight: '700' },

  actions: { gap: 10 },
});
