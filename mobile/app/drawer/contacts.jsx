import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SectionList, RefreshControl } from 'react-native';
import * as ExpoContacts from 'expo-contacts';
import * as Clipboard from 'expo-clipboard';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, radius, typography } from '@/constants/theme';
import { useSurvey } from '@/store/SurveyContext';
import { SearchBar } from '@/components/SearchBar';
import { PrimaryButton } from '@/components/PrimaryButton';
import { EmptyState } from '@/components/EmptyState';

const avatarGradients = [
  ['#DC6B3E', '#B8532E'],
  ['#7C6A9E', '#5F4D82'],
  ['#5A7D9A', '#3E5F78'],
  ['#4C7A5A', '#3A6046'],
  ['#C98A2E', '#A67022'],
  ['#6B7280', '#4B5563'],
];

export default function ContactsScreen() {
  const router = useRouter();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { source } = useLocalSearchParams();
  const { setDraftAttachment } = useSurvey();
  const [permission, setPermission] = useState(null);
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await ExpoContacts.getPermissionsAsync();
      setPermission(status);
      if (status === 'granted') fetchContacts();
    })();
  }, []);

  async function fetchContacts() {
    setRefreshing(true);
    try {
      const { data } = await ExpoContacts.getContactsAsync({
        sort: 'firstName',
        fields: [ExpoContacts.Fields.Name, ExpoContacts.Fields.PhoneNumbers],
      });
      setContacts(data || []);
    } catch (e) {}
    setRefreshing(false);
  }

  async function askPermission() {
    const { status } = await ExpoContacts.requestPermissionsAsync();
    setPermission(status);
    if (status === 'granted') fetchContacts();
  }

  async function copyNumber(phone) {
    await Clipboard.setStringAsync(phone);
  }

  function handleUseForSurvey(name, phone) {
    setDraftAttachment('contact', phone);
    setDraftAttachment('contactName', name);
    if (source === 'dashboard') router.replace('/drawer/new-survey');
    else router.back();
  }

  function getFullName(c) {
    return c.name || `${c.firstName || ''} ${c.lastName || ''}`.trim() || 'Unknown';
  }

  const q = search.toLowerCase();
  const filtered = contacts.filter(c => {
    if (!c) return false;
    return getFullName(c).toLowerCase().includes(q);
  });

  const sections = Array.from(new Set(filtered.map(c => {
    if (!c) return '#';
    const letter = getFullName(c)[0].toUpperCase();
    return /^[A-Z]$/.test(letter) ? letter : '#';
  }))).sort().map(letter => ({
    title: letter,
    data: filtered.filter(c => {
      if (!c) return false;
      const char = getFullName(c)[0].toUpperCase();
      return letter === '#' ? !/^[A-Z]$/.test(char) : char === letter;
    }),
  }));

  if (!permission) return (
    <View style={styles.center}>
      <Text style={styles.centerText}>Loading contacts...</Text>
    </View>
  );

  if (permission !== 'granted') return (
    <View style={styles.center}>
      <LinearGradient colors={[colors.skyGlow, colors.skyBg]} style={styles.permIcon}>
        <Ionicons name="people-outline" size={40} color={colors.sky} />
      </LinearGradient>
      <Text style={styles.permTitle}>Contacts Access Required</Text>
      <Text style={styles.permSub}>Allow contacts access to link customer details with your surveys</Text>
      <View style={{ marginTop: 24, width: '80%' }}>
        <PrimaryButton title="Allow Access" onPress={askPermission} />
      </View>
    </View>
  );

  return (
    <View style={styles.page}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <View style={styles.moduleRow}>
          <TouchableOpacity onPress={() => navigation.openDrawer()} activeOpacity={0.7}>
            <View style={[styles.moduleIcon, { backgroundColor: colors.skyBg, width: 48, height: 48, borderRadius: 14 }]}>
              <Ionicons name="people-outline" size={24} color={colors.sky} />
            </View>
          </TouchableOpacity>
          <View>
            <Text style={styles.headerTitle}>Contacts</Text>
            <Text style={styles.headerSub}>{contacts.length} total contacts</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.reloadBtn} onPress={fetchContacts} activeOpacity={0.7}>
          <Ionicons name="refresh-outline" size={20} color={colors.sky} />
        </TouchableOpacity>
      </View>

      <View style={styles.body}>
        {/* Search */}
        <SearchBar value={search} onChangeText={setSearch} placeholder="Search contacts..." />

        {filtered.length === 0 ? (
          <EmptyState
            title="No contacts found"
            subtitle={search ? 'Try searching a different name' : 'Pull down to refresh or check your device contacts'}
          />
        ) : (
          <SectionList
            sections={sections}
            keyExtractor={(item) => item.id || Math.random().toString()}
            showsVerticalScrollIndicator={false}
            stickySectionHeadersEnabled={true}
            contentContainerStyle={{ paddingBottom: 120 }}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={fetchContacts}
                tintColor={colors.sky}
              />
            }
            renderSectionHeader={({ section }) => (
              <View style={styles.sectionHeaderWrap}>
                <Text style={styles.sectionHeader}>{section.title}</Text>
              </View>
            )}
            renderItem={({ item }) => {
              const name = getFullName(item);
              const initial = (name[0] || '?').toUpperCase();
              const phone = item.phoneNumbers?.[0]?.number;
              const charCode = initial.charCodeAt(0) || 0;
              const gradientIndex = charCode % avatarGradients.length;
              const gradient = avatarGradients[gradientIndex];

              return (
                <View style={styles.contactItem}>
                  <LinearGradient
                    colors={gradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.avatar}
                  >
                    <Text style={styles.avatarText}>{initial}</Text>
                  </LinearGradient>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.contactName}>{name}</Text>
                    <Text style={styles.contactPhone}>{phone || 'No Number'}</Text>
                  </View>
                  <View style={styles.contactActions}>
                    {phone ? (
                      <>
                        <TouchableOpacity style={styles.actionBtn} onPress={() => copyNumber(phone)} activeOpacity={0.7}>
                          <Ionicons name="copy-outline" size={15} color={colors.textSecondary} />
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={[styles.actionBtn, { backgroundColor: colors.primaryBg }]}
                          onPress={() => handleUseForSurvey(name, phone)}
                          activeOpacity={0.7}
                        >
                          <Ionicons name="add-outline" size={17} color={colors.primary} />
                        </TouchableOpacity>
                      </>
                    ) : (
                      <Text style={styles.noPhoneText}>N/A</Text>
                    )}
                  </View>
                </View>
              );
            }}
          />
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
    borderWidth: 1, borderColor: colors.skyBg,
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
  moduleRow: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
  moduleIcon: {
    width: 44, height: 44, borderRadius: 13,
    alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { fontSize: 20, fontWeight: '800', color: colors.textPrimary, letterSpacing: -0.4 },
  headerSub: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  reloadBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: colors.skyBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 'auto',
  },

  body: { flex: 1, paddingHorizontal: spacing.lg, paddingTop: 16, paddingBottom: 100 },

  sectionHeaderWrap: {
    backgroundColor: colors.canvas,
    paddingVertical: 6,
    paddingLeft: 4,
  },
  sectionHeader: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.sky,
    letterSpacing: 1,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: colors.base,
    borderWidth: 1,
    borderColor: colors.border,
    borderTopWidth: 1.5,
    borderTopColor: 'rgba(255,255,255,0.2)',
    marginBottom: 8,
    gap: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#FFF', fontSize: 15, fontWeight: '800' },
  contactName: { ...typography.bodyBold, color: colors.textPrimary },
  contactPhone: { fontSize: 13, color: colors.textSecondary, marginTop: 2 },
  contactActions: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  actionBtn: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noPhoneText: {
    fontSize: 12,
    color: colors.textMuted,
    fontWeight: '600',
    paddingRight: 8,
  },
});
