import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { apiRequest } from '../services/api';

const STATUSES = ['enrolled', 'completed', 'dropped'];

export default function SubjectFormScreen({ route, navigation }) {
  const mode = route.params?.mode || 'create';
  const existing = route.params?.subject || {};

  const [code, setCode] = useState(existing.code || '');
  const [title, setTitle] = useState(existing.title || '');
  const [instructor, setInstructor] = useState(existing.instructor || '');
  const [schedule, setSchedule] = useState(existing.schedule || '');
  const [units, setUnits] = useState(existing.units ? String(existing.units) : '3');
  const [status, setStatus] = useState(existing.status || 'enrolled');
  const [notes, setNotes] = useState(existing.notes || '');
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSave = async () => {
    setErrorMsg('');
    if (!code.trim() || !title.trim()) {
      setErrorMsg('Subject code and title are required.');
      return;
    }

    const parsedUnits = parseInt(units, 10);
    if (Number.isNaN(parsedUnits) || parsedUnits < 1 || parsedUnits > 12) {
      setErrorMsg('Units must be a number between 1 and 12.');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        code: code.trim(),
        title: title.trim(),
        instructor: instructor.trim() || null,
        schedule: schedule.trim() || null,
        units: parsedUnits,
        status,
        notes: notes.trim() || null,
      };

      if (mode === 'edit' && existing.id) {
        await apiRequest(`/subjects/${existing.id}`, { method: 'PUT', body: payload });
      } else {
        await apiRequest('/subjects', { method: 'POST', body: payload });
      }

      navigation.goBack();
    } catch (err) {
      const firstValidation = err.errors ? Object.values(err.errors).flat()[0] : null;
      setErrorMsg(firstValidation || err.message || 'Could not save subject.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          {errorMsg ? (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{errorMsg}</Text>
            </View>
          ) : null}

          <Text style={styles.label}>Subject Code *</Text>
          <TextInput
            style={styles.input}
            value={code}
            onChangeText={setCode}
            placeholder="e.g. ITM114"
            autoCapitalize="characters"
          />

          <Text style={styles.label}>Subject Title *</Text>
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
            placeholder="e.g. Mobile Application Development"
          />

          <Text style={styles.label}>Instructor</Text>
          <TextInput
            style={styles.input}
            value={instructor}
            onChangeText={setInstructor}
            placeholder="e.g. Prof. Santos"
          />

          <Text style={styles.label}>Schedule</Text>
          <TextInput
            style={styles.input}
            value={schedule}
            onChangeText={setSchedule}
            placeholder="e.g. Mon / Wed 10:00 AM - 11:30 AM"
          />

          <Text style={styles.label}>Units (1-12)</Text>
          <TextInput
            style={styles.input}
            value={units}
            onChangeText={setUnits}
            keyboardType="number-pad"
          />

          <Text style={styles.label}>Status</Text>
          <View style={styles.statusRow}>
            {STATUSES.map((st) => (
              <TouchableOpacity
                key={st}
                style={[styles.statusBtn, status === st && styles.statusBtnActive]}
                onPress={() => setStatus(st)}
              >
                <Text style={[styles.statusText, status === st && styles.statusTextActive]}>
                  {st.toUpperCase()}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Notes</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={3}
            placeholder="Optional reminders or room number..."
          />

          <TouchableOpacity
            style={[styles.saveBtn, saving && { opacity: 0.7 }]}
            onPress={handleSave}
            disabled={saving}
          >
            {saving ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={styles.saveBtnText}>
                {mode === 'edit' ? 'Save Changes' : 'Add Subject'}
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#eef2ff' },
  container: { padding: 18, flexGrow: 1 },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#c7d2fe',
  },
  errorBox: { backgroundColor: '#fee2e2', padding: 10, borderRadius: 10, marginBottom: 12 },
  errorText: { color: '#b91c1c', fontSize: 13 },
  label: { fontSize: 13, fontWeight: '600', color: '#374151', marginTop: 10, marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    backgroundColor: '#f9fafb',
  },
  textArea: { minHeight: 80, textAlignVertical: 'top' },
  statusRow: { flexDirection: 'row', gap: 8, marginTop: 4 },
  statusBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#c7d2fe',
    alignItems: 'center',
  },
  statusBtnActive: { backgroundColor: '#4f46e5', borderColor: '#4f46e5' },
  statusText: { fontSize: 11, fontWeight: 'bold', color: '#374151' },
  statusTextActive: { color: '#ffffff' },
  saveBtn: {
    backgroundColor: '#4f46e5',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 20,
  },
  saveBtnText: { color: '#ffffff', fontWeight: 'bold', fontSize: 16 },
});
