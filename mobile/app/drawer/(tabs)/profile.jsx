import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert, TextInput, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, radius, typography } from '@/constants/theme';
import { useSurvey } from '@/store/SurveyContext';
import { Avatar } from '@/components/Avatar';
import { Card } from '@/components/Card';
import { PrimaryButton } from '@/components/PrimaryButton';

export default function ProfileScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const {
    profilePicture, setProfilePicture, surveys,
    profileName, setProfileName,
    profileRole, setProfileRole,
    profileBranch, setProfileBranch,
    profileYear, setProfileYear,
    profileStudentId, setProfileStudentId,
    profileEmail, setProfileEmail,
  } = useSurvey();
  const [pic, setPic] = useState(profilePicture || '');
  const [showModal, setShowModal] = useState(false);

  // Edit form state
  const [form, setForm] = useState({
    name: profileName,
    role: profileRole,
    branch: profileBranch,
    year: profileYear,
    studentId: profileStudentId,
    email: profileEmail,
  });

  const details = [
    { icon: 'book-outline',     label: 'Branch',     value: profileBranch,     color: colors.violet, bg: colors.violetBg },
    { icon: 'calendar-outline', label: 'Year',        value: profileYear,       color: colors.amber,  bg: colors.amberBg },
    { icon: 'card-outline',     label: 'Student ID',  value: profileStudentId,  color: colors.sky,    bg: colors.skyBg },
    { icon: 'mail-outline',     label: 'Email',       value: profileEmail,      color: colors.primary, bg: colors.primaryBg },
  ];

  const totalSurveys = surveys.length;
  const submitted = surveys.filter(s => s.submitted).length;
  const pending = totalSurveys - submitted;

  function openEdit() {
    setForm({ name: profileName, role: profileRole, branch: profileBranch, year: profileYear, studentId: profileStudentId, email: profileEmail });
    setShowModal(true);
  }

  function saveProfile() {
    setProfileName(form.name);
    setProfileRole(form.role);
    setProfileBranch(form.branch);
    setProfileYear(form.year);
    setProfileStudentId(form.studentId);
    setProfileEmail(form.email);
    setShowModal(false);
  }

  async function pickFromGallery() {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) return;
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.8, allowsEditing: true, aspect: [1, 1] });
    if (!result.canceled) { setPic(result.assets[0].uri); setProfilePicture(result.assets[0].uri); }
  }

  async function takePhoto() {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) return;
    const result = await ImagePicker.launchCameraAsync({ quality: 0.8, allowsEditing: true, aspect: [1, 1] });
    if (!result.canceled) { setPic(result.assets[0].uri); setProfilePicture(result.assets[0].uri); }
  }

  function changePicture() {
    Alert.alert('Profile Picture', 'Choose an option', [
      { text: 'Take Photo', onPress: takePhoto },
      { text: 'Choose from Gallery', onPress: pickFromGallery },
      { text: 'Remove', style: 'destructive', onPress: () => { setPic(''); setProfilePicture(null); } },
      { text: 'Cancel', style: 'cancel' },
    ]);
  }

  return (
    <View style={styles.page}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <TouchableOpacity onPress={() => navigation.openDrawer()} activeOpacity={0.7}>
            <View style={{ width: 48, height: 48, borderRadius: 14, backgroundColor: colors.primaryBg, alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name="person-outline" size={24} color={colors.primary} />
            </View>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profile</Text>
        </View>
      </View>
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: 20 }]} showsVerticalScrollIndicator={false}>
      <View style={styles.hero}>
        <View style={styles.heroBg} />
        <TouchableOpacity onPress={changePicture} style={styles.avatarWrap} activeOpacity={0.85}>
          <Avatar uri={pic} name={profileName} size={88} showBadge />
          <View style={styles.editBadge}>
            <Ionicons name="camera" size={13} color="#FFF" />
          </View>
        </TouchableOpacity>
        <Text style={styles.name}>{profileName}</Text>
        <View style={styles.roleRow}>
          <View style={styles.roleDot} />
          <Text style={styles.role}>{profileRole}</Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        {[
          { label: 'Surveys',   value: totalSurveys, color: colors.primary },
          { label: 'Submitted', value: submitted,    color: colors.violet },
          { label: 'Pending',   value: pending,      color: colors.amber },
        ].map((s, i) => (
          <View key={i} style={styles.statBlock}>
            <Text style={[styles.statNum, { color: s.color }]}>{s.value}</Text>
            <Text style={styles.statLbl}>{s.label}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>PROFILE DETAILS</Text>
        <Card padded={false}>
          {details.map((item, i) => (
            <View key={i} style={[styles.detailRow, i < details.length - 1 && styles.detailBorder]}>
              <View style={[styles.detailIcon, { backgroundColor: item.bg }]}>
                <Ionicons name={item.icon} size={18} color={item.color} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.detailLabel}>{item.label}</Text>
                <Text style={styles.detailValue}>{item.value}</Text>
              </View>
            </View>
          ))}
        </Card>
      </View>

      <View style={styles.section}>
        <PrimaryButton title="Edit Profile" onPress={openEdit} icon={<Ionicons name="create-outline" size={18} color="#FFF" />} />
      </View>

      <View style={{ height: 160 }} />
    </ScrollView>

    {/* Edit Modal */}
    <Modal visible={showModal} animationType="slide" transparent>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.modalOverlay}>
        <View style={[styles.modalSheet, { paddingBottom: insets.bottom + 20 }]}>
          <View style={styles.modalHandle} />
          <Text style={styles.modalTitle}>Edit Profile</Text>

          <TouchableOpacity onPress={changePicture} style={styles.modalPicRow}>
            <Avatar uri={pic} name={form.name} size={60} />
            <Text style={styles.modalPicText}>Change Profile Picture</Text>
          </TouchableOpacity>

          <ScrollView style={styles.modalFields} showsVerticalScrollIndicator={false}>
            {[
              { key: 'name', label: 'Full Name' },
              { key: 'role', label: 'Role' },
              { key: 'branch', label: 'Branch' },
              { key: 'year', label: 'Year' },
              { key: 'studentId', label: 'Student ID' },
              { key: 'email', label: 'Email' },
            ].map(f => (
              <View key={f.key} style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>{f.label}</Text>
                <TextInput
                  style={styles.fieldInput}
                  value={form[f.key]}
                  onChangeText={v => setForm(p => ({ ...p, [f.key]: v }))}
                  placeholderTextColor={colors.textMuted}
                  autoCapitalize="none"
                />
              </View>
            ))}
          </ScrollView>

          <View style={{ gap: 10, marginTop: 16 }}>
            <PrimaryButton title="Save Changes" onPress={saveProfile} />
            <PrimaryButton title="Cancel" onPress={() => setShowModal(false)} variant="outline" />
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.canvas },
  header: {
    backgroundColor: colors.canvas,
    paddingHorizontal: spacing.lg,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerTitle: { fontSize: 20, fontWeight: '800', color: colors.textPrimary, letterSpacing: -0.4 },
  content: { paddingHorizontal: spacing.lg },

  hero: {
    alignItems: 'center',
    paddingVertical: 32,
    marginBottom: 8,
    position: 'relative',
  },
  heroBg: {
    position: 'absolute',
    top: 0, left: -40, right: -40,
    height: 180,
    borderRadius: 120,
    backgroundColor: 'rgba(220, 107, 62, 0.07)',
    transform: [{ scaleX: 1.3 }],
  },
  avatarWrap: { position: 'relative', marginBottom: 16 },
  editBadge: {
    position: 'absolute',
    bottom: 4, right: 4,
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2.5, borderColor: colors.canvas,
  },
  name: {
    fontSize: 26, fontWeight: '800', color: colors.textPrimary,
    letterSpacing: -0.6, marginBottom: 6,
  },
  roleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  roleDot: { width: 7, height: 7, borderRadius: 3.5, backgroundColor: colors.primary },
  role: { fontSize: 14, fontWeight: '500', color: colors.textSecondary },

  statsRow: {
    flexDirection: 'row',
    backgroundColor: colors.base,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 24,
    overflow: 'hidden',
  },
  statBlock: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 18,
    borderRightWidth: 1,
    borderRightColor: colors.divider,
  },
  statNum: { fontSize: 26, fontWeight: '900', letterSpacing: -0.8 },
  statLbl: { fontSize: 11, fontWeight: '600', color: colors.textMuted, marginTop: 3, textTransform: 'uppercase', letterSpacing: 0.5 },

  section: { marginBottom: 20 },
  sectionLabel: {
    fontSize: 11, fontWeight: '700', color: colors.textMuted,
    letterSpacing: 1, textTransform: 'uppercase',
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 14, paddingHorizontal: 16, gap: 14,
  },
  detailBorder: { borderBottomWidth: 1, borderBottomColor: colors.divider },
  detailIcon: {
    width: 38, height: 38, borderRadius: 11,
    alignItems: 'center', justifyContent: 'center',
  },
  detailLabel: {
    fontSize: 10, fontWeight: '700', color: colors.textMuted,
    textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 2,
  },
  detailValue: { fontSize: 15, fontWeight: '600', color: colors.textPrimary },

  // Modal
  modalOverlay: {
    flex: 1, justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modalSheet: {
    backgroundColor: colors.base,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: spacing.lg,
    paddingTop: 12,
    maxHeight: '90%',
  },
  modalHandle: {
    width: 40, height: 4, borderRadius: 2,
    backgroundColor: colors.border,
    alignSelf: 'center', marginBottom: 16,
  },
  modalTitle: { fontSize: 22, fontWeight: '800', color: colors.textPrimary, marginBottom: 16 },
  modalPicRow: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    paddingVertical: 14, paddingHorizontal: 16,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    marginBottom: 16,
  },
  modalPicText: { fontSize: 15, fontWeight: '600', color: colors.primary },
  modalFields: { maxHeight: 320 },
  fieldGroup: { marginBottom: 14 },
  fieldLabel: {
    fontSize: 11, fontWeight: '700', color: colors.textMuted,
    textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 6,
  },
  fieldInput: {
    height: 46, borderRadius: 12, paddingHorizontal: 14,
    backgroundColor: colors.surface, borderWidth: 1,
    borderColor: colors.border, fontSize: 15,
    fontWeight: '600', color: colors.textPrimary,
  },
});
