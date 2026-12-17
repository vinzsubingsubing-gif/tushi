import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { apiRequest } from '../services/api';

const FILTERS = ['all', 'enrolled', 'completed', 'dropped'];

const STATUS_STYLES = {
  enrolled: { bg: '#dbeafe', text: '#1d4ed8' },
  completed: { bg: '#dcfce7', text: '#15803d' },
  dropped: { bg: '#fee2e2', text: '#b91c1c' },
};

export default function SubjectsListScreen({ navigation }) {
  const [subjects, setSubjects] = useState([]);
  const [meta, setMeta] = useState({ total: 0, enrolled: 0, completed: 0, total_units: 0 });
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchSubjects = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    setErrorMsg('');

    try {
      const params = new URLSearchParams();
      if (statusFilter !== 'all') params.append('status', statusFilter);
      if (search.trim()) params.append('search', search.trim());
      const query = params.toString() ? `?${params.toString()}` : '';

      const res = await apiRequest(`/subjects${query}`);
      setSubjects(res.data || []);
      if (res.meta) setMeta(res.meta);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to load subjects.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [statusFilter, search]);

  useFocusEffect(
    useCallback(() => {
      fetchSubjects(false);
    }, [fetchSubjects])
  );

  const renderItem = ({ item }) => {
    const badge = STATUS_STYLES[item.status] || STATUS_STYLES.enrolled;
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('SubjectDetail', { subjectId: item.id, subject: item })}
      >
        <View style={styles.cardTop}>
          <Text style={styles.code}>{item.code}</Text>
          <View style={[styles.badge, { backgroundColor: badge.bg }]}>
            <Text style={[styles.badgeText, { color: badge.text }]}>{item.status}</Text>
          </View>
        </View>
        <Text style={styles.subjectTitle}>{item.title}</Text>
        <View style={styles.cardFooter}>
          <Text style={styles.metaText}>
            <Ionicons name="person-outline" size={12} color="#6b7280" /> {item.instructor || 'TBA'}
          </Text>
          <Text style={styles.metaText}>{item.units} units</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{meta.total}</Text>
          <Text style={styles.statLabel}>Subjects</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{meta.enrolled}</Text>
          <Text style={styles.statLabel}>Enrolled</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{meta.total_units}</Text>
          <Text style={styles.statLabel}>Units</Text>
        </View>
      </View>

      <View style={styles.searchWrap}>
        <Ionicons name="search" size={18} color="#6b7280" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search code, title, or instructor..."
          value={search}
          onChangeText={setSearch}
          onSubmitEditing={() => fetchSubjects(false)}
          returnKeyType="search"
        />
        {search ? (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Ionicons name="close-circle" size={18} color="#9ca3af" />
          </TouchableOpacity>
        ) : null}
      </View>

      <View style={styles.filterRow}>
        {FILTERS.map((f) => {
          const active = statusFilter === f;
          return (
            <TouchableOpacity
              key={f}
              style={[styles.chip, active && styles.chipActive]}
              onPress={() => setStatusFilter(f)}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {errorMsg ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{errorMsg}</Text>
          <TouchableOpacity onPress={() => fetchSubjects(false)}>
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : null}

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#4f46e5" />
          <Text style={styles.loadingText}>Loading subjects...</Text>
        </View>
      ) : (
        <FlatList
          data={subjects}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => fetchSubjects(true)}
              colors={['#4f46e5']}
            />
          }
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Ionicons name="book-outline" size={44} color="#9ca3af" />
              <Text style={styles.emptyTitle}>No subjects found</Text>
              <Text style={styles.emptySubtitle}>Tap the + button below to add your first subject.</Text>
            </View>
          }
        />
      )}

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('SubjectForm', { mode: 'create' })}
      >
        <Ionicons name="add" size={28} color="#ffffff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#eef2ff' },
  statsRow: { flexDirection: 'row', gap: 10, paddingHorizontal: 16, paddingTop: 14 },
  statBox: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#c7d2fe',
  },
  statNumber: { fontSize: 20, fontWeight: 'bold', color: '#4f46e5' },
  statLabel: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginTop: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#d1d5db',
    gap: 8,
  },
  searchInput: { flex: 1, paddingVertical: 10, fontSize: 14 },
  filterRow: { flexDirection: 'row', gap: 8, paddingHorizontal: 16, marginTop: 10, marginBottom: 6 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#c7d2fe',
  },
  chipActive: { backgroundColor: '#4f46e5', borderColor: '#4f46e5' },
  chipText: { fontSize: 12, fontWeight: '600', color: '#374151' },
  chipTextActive: { color: '#ffffff' },
  listContent: { padding: 16, paddingBottom: 90 },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 5,
    borderLeftColor: '#4f46e5',
    borderWidth: 1,
    borderColor: '#e0e7ff',
  },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  code: { fontSize: 13, fontWeight: 'bold', color: '#4f46e5' },
  badge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 999 },
  badgeText: { fontSize: 11, fontWeight: 'bold', textTransform: 'uppercase' },
  subjectTitle: { fontSize: 16, fontWeight: 'bold', color: '#1f2937', marginTop: 6 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  metaText: { fontSize: 12, color: '#6b7280' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { marginTop: 10, color: '#6b7280' },
  errorBox: {
    marginHorizontal: 16,
    marginTop: 8,
    backgroundColor: '#fee2e2',
    padding: 12,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  errorText: { color: '#b91c1c', fontSize: 13, flex: 1, marginRight: 8 },
  retryText: { color: '#991b1b', fontWeight: 'bold' },
  emptyBox: { alignItems: 'center', marginTop: 50, paddingHorizontal: 24 },
  emptyTitle: { fontSize: 17, fontWeight: 'bold', color: '#374151', marginTop: 10 },
  emptySubtitle: { fontSize: 13, color: '#6b7280', textAlign: 'center', marginTop: 4 },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#4f46e5',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },
});
