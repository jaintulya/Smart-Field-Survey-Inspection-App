import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet, Alert } from 'react-native';
import * as ExpoClipboard from 'expo-clipboard';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '@/constants/theme';
import { useSurvey } from '@/store/SurveyContext';
import { Card } from '@/components/Card';
import { PrimaryButton } from '@/components/PrimaryButton';
import { SectionTitle } from '@/components/SectionTitle';
import { EmptyState } from '@/components/EmptyState';
import { ConfirmationModal } from '@/components/ConfirmationModal';

export default function ClipboardScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { surveys } = useSurvey();
  const [notes, setNotes] = useState('');
  const [clearModal, setClearModal] = useState(false);

  const contacts = surveys.filter(s => s.contact).map(s => ({ name: s.client, number: s.contact }));

  async function copy(text, label) {
    await ExpoClipboard.setStringAsync(text);
    Alert.alert('Copied!', `${label} copied to clipboard.`);
  }

  async function pasteNotes() {
    const text = await ExpoClipboard.getStringAsync();
    if (text) {
      setNotes(text);
    } else {
      Alert.alert('Empty Clipboard', 'No text found in clipboard.');
    }
  }

  async function clearAll() {
    await ExpoClipboard.setStringAsync('');
    setNotes('');
    setClearModal(false);
    Alert.alert('Cleared!', 'Clipboard notes and clipboard data cleared.');
  }

  return (
    <View style={styles.page}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <TouchableOpacity style={styles.hamburgerBtn} onPress={() => navigation.openDrawer()}>
          <Ionicons name="menu-outline" size={22} color={colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.moduleRow}>
          <View style={[styles.moduleIcon, { backgroundColor: colors.primaryBg }]}>
            <Ionicons name="clipboard-outline" size={20} color={colors.primary} />
          </View>
          <View>
            <Text style={styles.headerTitle}>Clipboard</Text>
            <Text style={styles.headerSub}>Manage & paste workspace data</Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.body} contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        <SectionTitle title="Survey IDs" />
        <View style={styles.sectionWrap}>
          {surveys.length === 0 ? (
            <EmptyState title="No survey IDs" subtitle="Create a survey to generate a unique ID." />
          ) : (
            surveys.map((item, i) => (
              <TouchableOpacity
                key={i}
                style={styles.rowCard}
                onPress={() => copy(`SURVEY-${i + 1}`, `Survey ID for ${item.site}`)}
                activeOpacity={0.7}
              >
                <View style={[styles.rowIconWrap, { backgroundColor: colors.primaryBg }]}>
                  <Ionicons name="document-text-outline" size={18} color={colors.primary} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.rowTitle}>{item.site}</Text>
                  <Text style={styles.rowSub}>SURVEY-{i + 1}</Text>
                </View>
                <Ionicons name="copy-outline" size={16} color={colors.textSecondary} />
              </TouchableOpacity>
            ))
          )}
        </View>

        <SectionTitle title="Contact Numbers" />
        <View style={styles.sectionWrap}>
          {contacts.length === 0 ? (
            <EmptyState title="No contact numbers" subtitle="Add contacts to surveys to show them here." />
          ) : (
            contacts.map((item, i) => (
              <TouchableOpacity
                key={i}
                style={styles.rowCard}
                onPress={() => copy(item.number, `${item.name}'s contact number`)}
                activeOpacity={0.7}
              >
                <View style={[styles.rowIconWrap, { backgroundColor: colors.skyBg }]}>
                  <Ionicons name="call-outline" size={18} color={colors.sky} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.rowTitle}>{item.name}</Text>
                  <Text style={styles.rowSub}>{item.number}</Text>
                </View>
                <Ionicons name="copy-outline" size={16} color={colors.textSecondary} />
              </TouchableOpacity>
            ))
          )}
        </View>

        <SectionTitle title="Notes Workspace" />
        <View style={styles.sectionWrap}>
          <Card padded={false} style={styles.notesContainer}>
            <TextInput
              style={styles.notesInput}
              value={notes}
              onChangeText={setNotes}
              placeholder="Type or paste notes here..."
              placeholderTextColor={colors.textMuted}
              multiline
              textAlignVertical="top"
            />
          </Card>
          <View style={styles.actionRow}>
            <PrimaryButton
              title="Paste Notes"
              onPress={pasteNotes}
              variant="outline"
              style={{ flex: 1 }}
              fullWidth={false}
              icon={<Ionicons name="clipboard-outline" size={16} color={colors.primary} />}
            />
            <PrimaryButton
              title="Clear notes"
              onPress={() => setClearModal(true)}
              variant="danger"
              style={{ flex: 1 }}
              fullWidth={false}
              icon={<Ionicons name="trash-outline" size={16} color="#FFF" />}
            />
          </View>
        </View>
      </ScrollView>

      <ConfirmationModal
        visible={clearModal}
        title="Clear notes workspace?"
        message="This will clear current notes workspace content."
        confirmLabel="Clear"
        variant="danger"
        onConfirm={clearAll}
        onCancel={() => setClearModal(false)}
      />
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

  body: { flex: 1, paddingHorizontal: spacing.lg, paddingTop: 12 },
  sectionWrap: { marginBottom: 8 },

  rowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    backgroundColor: colors.base,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 8,
    gap: 12,
  },
  rowIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowTitle: { ...typography.bodyBold, color: colors.textPrimary },
  rowSub: { fontSize: 13, color: colors.textSecondary, marginTop: 2 },

  notesContainer: {
    backgroundColor: colors.base,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 12,
  },
  notesInput: {
    padding: 16,
    minHeight: 120,
    fontSize: 15,
    color: colors.textPrimary,
    lineHeight: 22,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
  },
});
