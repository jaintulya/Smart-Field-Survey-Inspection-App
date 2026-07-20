import { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing, radius, typography } from '@/constants/theme';
import { useSurvey } from '@/store/SurveyContext';
import { SearchBar } from '@/components/SearchBar';
import { SurveyCard } from '@/components/SurveyCard';
import { EmptyState } from '@/components/EmptyState';
import { ConfirmationModal } from '@/components/ConfirmationModal';

const FILTERS = [
  { key: 'All',       color: colors.textSecondary },
  { key: 'Draft',     color: colors.amber },
  { key: 'Submitted', color: colors.primary },
  { key: 'High',      color: colors.danger },
  { key: 'Medium',    color: colors.amber },
  { key: 'Low',       color: colors.primary },
];

export default function HistoryScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { surveys, removeSurvey, clearAllSurveys } = useSurvey();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [deleteModal, setDeleteModal] = useState(false);
  const [deleteAllModal, setDeleteAllModal] = useState(false);
  const [deleteIndex, setDeleteIndex] = useState(null);

  useFocusEffect(() => {});

  const filtered = surveys.filter(s => {
    if (!s) return false;
    const site = (s.site || '').toLowerCase();
    const client = (s.client || '').toLowerCase();
    const q = search.toLowerCase();
    const matchSearch = site.includes(q) || client.includes(q);
    let matchFilter;
    if (filter === 'All') matchFilter = true;
    else if (filter === 'Draft') matchFilter = !s.submitted;
    else if (filter === 'Submitted') matchFilter = s.submitted;
    else matchFilter = s.priority === filter;
    return matchSearch && matchFilter;
  });

  function confirmDelete(index) { setDeleteIndex(index); setDeleteModal(true); }
  function handleDelete() { if (deleteIndex !== null) removeSurvey(deleteIndex); setDeleteModal(false); setDeleteIndex(null); }

  return (
    <View style={styles.page}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.headerTitle}>History</Text>
            <View style={styles.headerSubRow}>
              <View style={styles.countBadge}>
                <Text style={styles.countText}>{surveys.length}</Text>
              </View>
              <Text style={styles.headerSub}>surveys total</Text>
            </View>
          </View>
          {surveys.length > 1 && (
            <TouchableOpacity style={styles.deleteAllBtn} onPress={() => setDeleteAllModal(true)}>
              <Ionicons name="trash-outline" size={18} color={colors.danger} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View style={styles.body}>
        {/* Search */}
        <SearchBar value={search} onChangeText={setSearch} placeholder="Search by site or client..." />

        {/* Filter chips */}
        <View style={styles.filterRow}>
          {FILTERS.map(f => (
            <TouchableOpacity
              key={f.key}
              style={[styles.filterChip, filter === f.key && { backgroundColor: `${f.color}18`, borderColor: f.color }]}
              onPress={() => setFilter(f.key)}
              activeOpacity={0.7}
            >
              {filter === f.key && <View style={[styles.filterDot, { backgroundColor: f.color }]} />}
              <Text style={[styles.filterText, filter === f.key && { color: f.color, fontWeight: '700' }]}>
                {f.key}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {filtered.length === 0 ? (
          <EmptyState
            title="No surveys found"
            subtitle={search ? 'Try a different search term' : 'Create your first survey'}
            action={{ label: 'New Survey', onPress: () => router.push('/drawer/new-survey') }}
          />
        ) : (
          <FlatList
            data={filtered}
            keyExtractor={(_, i) => String(i)}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 160 }}
            renderItem={({ item }) => {
              const realIdx = surveys.indexOf(item);
              return (
                <View style={styles.surveyItem}>
                  <SurveyCard
                    survey={item}
                    onPress={() => router.push(`/drawer/survey-preview?index=${realIdx}`)}
                  />
                  <View style={styles.cardActions}>
                    <TouchableOpacity
                      style={[styles.cardAction, { backgroundColor: colors.skyBg }]}
                      onPress={() => router.push(`/drawer/survey-preview?index=${realIdx}`)}
                    >
                      <Ionicons name="eye-outline" size={15} color={colors.sky} />
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[styles.cardAction, { backgroundColor: colors.primaryBg }]}
                      onPress={() => router.push(`/drawer/survey-edit?index=${realIdx}`)}
                    >
                      <Ionicons name="create-outline" size={15} color={colors.primary} />
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[styles.cardAction, { backgroundColor: colors.dangerBg }]}
                      onPress={() => confirmDelete(realIdx)}
                    >
                      <Ionicons name="trash-outline" size={15} color={colors.danger} />
                    </TouchableOpacity>
                  </View>
                </View>
              );
            }}
          />
        )}
      </View>

      <ConfirmationModal
        visible={deleteModal}
        title="Delete Survey"
        message="Are you sure you want to delete this survey? This action cannot be undone."
        confirmLabel="Delete"
        variant="danger"
        onConfirm={handleDelete}
        onCancel={() => setDeleteModal(false)}
      />
      <ConfirmationModal
        visible={deleteAllModal}
        title="Delete All Surveys"
        message="This will permanently delete all surveys. Are you sure?"
        confirmLabel="Delete All"
        variant="danger"
        onConfirm={() => { clearAllSurveys(); setDeleteAllModal(false); }}
        onCancel={() => setDeleteAllModal(false)}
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
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  headerTitle: { fontSize: 28, fontWeight: '800', color: colors.textPrimary, letterSpacing: -0.8 },
  headerSubRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  countBadge: {
    backgroundColor: colors.primaryBg,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  countText: { fontSize: 12, fontWeight: '800', color: colors.primary },
  headerSub: { fontSize: 13, color: colors.textMuted },
  deleteAllBtn: {
    width: 38, height: 38, borderRadius: 12,
    backgroundColor: colors.dangerBg,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: 'rgba(251,113,133,0.2)',
  },

  body: { flex: 1, paddingHorizontal: spacing.lg, paddingTop: 16 },

  filterRow: { flexDirection: 'row', gap: 8, marginBottom: 16, flexWrap: 'wrap' },
  filterChip: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    paddingHorizontal: 14, paddingVertical: 7,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1.5, borderColor: colors.border,
  },
  filterDot: { width: 6, height: 6, borderRadius: 3 },
  filterText: { fontSize: 12, fontWeight: '600', color: colors.textSecondary },

  surveyItem: { marginBottom: 4 },
  cardActions: {
    flexDirection: 'row', gap: 8,
    justifyContent: 'flex-end',
    paddingHorizontal: 4,
    marginTop: -4,
    marginBottom: 8,
  },
  cardAction: {
    width: 32, height: 32, borderRadius: 10,
    alignItems: 'center', justifyContent: 'center',
  },
});
