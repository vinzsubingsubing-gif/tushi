import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { apiRequest } from '../services/api';

const STATUSES = ['enrolled', 'completed', 'dropped'];

export default function SubjectDetailScreen({ route, navigation }) {
  const { subjectId, subject: initialSubject } = route.params;
  const [subject, setSubject] = useState(initialSubject || null);
  const [loading, setLoading] = useState(!initialSubject);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const loadDetail = useCallback(async () => {
    try {
      const res = await apiRequest(`/subjects/${subjectId}`);
      setSubject(res.data);
    } catch (err) {
      Alert.alert('Error', err.message || 'Could not load subject details.');
    } finally {
      setLoading(false);
    }
  }, [subjectId]);

  useFocusEffect(
    useCallback(() => {
      loadDetail();
    }, [loadDetail])
  );

  const handleStatusChange = async (newStatus) => {
    if (!subject || subject.status === newStatus) return;
    setUpdatingStatus(true);
    try {
      const res = await apiRequest(`/subjects/${subject.id}`, {
        method: 'PUT',
        body: { status: newStatus },
      });
      setSubject(res.data);
    } catch (err) {
      Alert.alert('Update Failed', err.message || 'Could not update status.');
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Subject',
      `Are you sure you want to delete ${subject.code}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await apiRequest(`/subjects/${subject.id}`, { method: 'DELETE' });
              navigation.goBack();
            } catch (err) {
              Alert.alert('Delete Failed', err.message || 'Could not delete subject.');
            }
          },
        },
      ]
    );
  };

  if (loading || !subject) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#4f46e5" />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.code}>{subject.code}</Text>
        <Text style={styles.title}>{subject.title}</Text>

        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Instructor</Text>
          <Text style={styles.detailValue}>{subject.instructor || 'TBA'}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Schedule</Text>
          <Text style={styles.detailValue}>{subject.schedule || 'TBA'}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Units</Text>
          <Text style={styles.detailValue}>{subject.units}</Text>
        </View>

        <Text style={styles.sectionLabel}>Notes</Text>
        <Text style={styles.notes}>{subject.notes || 'No notes provided.'}</Text>

        <Text style={styles.sectionLabel}>Quick Status Update</Text>
        <View style={styles.statusRow}>
          {STATUSES.map((st) => {
            const active = subject.status === st;
            return (
              <TouchableOpacity
                key={st}
                style={[styles.statusBtn, active && styles.statusBtnActive]}
                disabled={updatingStatus}
                onPress={() => handleStatusChange(st)}
              >
                <Text style={[styles.statusBtnText, active && styles.statusBtnTextActive]}>
                  {st.toUpperCase()}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.editBtn}
          onPress={() => navigation.navigate('SubjectForm', { mode: 'edit', subject })}
        >
          <Ionicons name="create-outline" size={18} color="#ffffff" />
          <Text style={styles.btnText}>Edit Subject</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
          <Ionicons name="trash-outline" size={18} color="#ffffff" />
          <Text style={styles.btnText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#eef2ff' },
  container: { padding: 18, backgroundColor: '#eef2ff', flexGrow: 1 },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#c7d2fe',
  },
  code: { fontSize: 14, fontWeight: 'bold', color: '#4f46e5' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#1f2937', marginTop: 4, marginBottom: 16 },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eef2ff',
  },
  detailLabel: { color: '#6b7280', fontWeight: '600' },
  detailValue: { color: '#1f2937', fontWeight: 'bold', flexShrink: 1, textAlign: 'right' },
  sectionLabel: { marginTop: 16, marginBottom: 6, fontSize: 13, fontWeight: 'bold', color: '#4f46e5' },
  notes: { color: '#374151', lineHeight: 20, backgroundColor: '#f8faff', padding: 12, borderRadius: 10 },
  statusRow: { flexDirection: 'row', gap: 8, marginTop: 6 },
  statusBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#c7d2fe',
    alignItems: 'center',
    backgroundColor: '#f8faff',
  },
  statusBtnActive: { backgroundColor: '#4f46e5', borderColor: '#4f46e5' },
  statusBtnText: { fontSize: 11, fontWeight: 'bold', color: '#374151' },
  statusBtnTextActive: { color: '#ffffff' },
  actions: { flexDirection: 'row', gap: 12, marginTop: 18 },
  editBtn: {
    flex: 1,
    flexDirection: 'row',
    gap: 6,
    backgroundColor: '#4f46e5',
    paddingVertical: 13,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteBtn: {
    flex: 1,
    flexDirection: 'row',
    gap: 6,
    backgroundColor: '#dc2626',
    paddingVertical: 13,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnText: { color: '#ffffff', fontWeight: 'bold', fontSize: 15 },
});
