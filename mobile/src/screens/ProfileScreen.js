import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';

export default function ProfileScreen() {
  const { user, stats, refreshProfile, updateProfile, logout } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [name, setName] = useState(user?.name || '');
  const [course, setCourse] = useState(user?.course || '');
  const [yearLevel, setYearLevel] = useState(user?.year_level || '');
  const [bio, setBio] = useState(user?.bio || '');

  const syncFields = (u) => {
    if (!u) return;
    setName(u.name || '');
    setCourse(u.course || '');
    setYearLevel(u.year_level || '');
    setBio(u.bio || '');
  };

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const res = await refreshProfile();
      syncFields(res.user);
    } catch (err) {
      Alert.alert('Sync Failed', err.message || 'Could not refresh profile.');
    } finally {
      setRefreshing(false);
    }
  }, [refreshProfile]);

  useFocusEffect(
    useCallback(() => {
      refreshProfile().then((res) => syncFields(res.user)).catch(() => {});
    }, [refreshProfile])
  );

  const handleSaveProfile = async () => {
    if (!name.trim() || !course.trim() || !yearLevel.trim()) {
      Alert.alert('Validation Error', 'Name, course, and year level are required.');
      return;
    }

    setSaving(true);
    try {
      const res = await updateProfile({
        name: name.trim(),
        course: course.trim(),
        year_level: yearLevel.trim(),
        bio: bio.trim() || null,
      });
      syncFields(res.user);
      setEditing(false);
      Alert.alert('Success', 'Profile updated and synced with Laravel backend.');
    } catch (err) {
      Alert.alert('Update Failed', err.message || 'Could not save profile.');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Do you want to sign out of StudentSync?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive', onPress: logout },
    ]);
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} colors={['#4f46e5']} />
      }
    >
      <View style={styles.headerCard}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={38} color="#ffffff" />
        </View>
        <Text style={styles.name}>{user?.name}</Text>
        <Text style={styles.email}>{user?.email}</Text>
        <Text style={styles.subInfo}>
          {user?.course} &bull; {user?.year_level}
        </Text>
      </View>

      {stats ? (
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{stats.enrolled}</Text>
            <Text style={styles.statLbl}>Enrolled</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{stats.completed}</Text>
            <Text style={styles.statLbl}>Completed</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{stats.total_units}</Text>
            <Text style={styles.statLbl}>Units</Text>
          </View>
        </View>
      ) : null}

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Student Information</Text>
          <TouchableOpacity onPress={() => setEditing((v) => !v)}>
            <Text style={styles.editLink}>{editing ? 'Cancel' : 'Edit'}</Text>
          </TouchableOpacity>
        </View>

        {editing ? (
          <>
            <Text style={styles.label}>Full Name</Text>
            <TextInput style={styles.input} value={name} onChangeText={setName} />

            <Text style={styles.label}>Course</Text>
            <TextInput style={styles.input} value={course} onChangeText={setCourse} />

            <Text style={styles.label}>Year Level</Text>
            <TextInput style={styles.input} value={yearLevel} onChangeText={setYearLevel} />

            <Text style={styles.label}>Bio</Text>
            <TextInput
              style={[styles.input, { minHeight: 70, textAlignVertical: 'top' }]}
              value={bio}
              onChangeText={setBio}
              multiline
            />

            <TouchableOpacity
              style={[styles.saveBtn, saving && { opacity: 0.7 }]}
              onPress={handleSaveProfile}
              disabled={saving}
            >
              {saving ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <Text style={styles.saveBtnText}>Save Profile</Text>
              )}
            </TouchableOpacity>
          </>
        ) : (
          <>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>Course</Text>
              <Text style={styles.rowValue}>{user?.course}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>Year Level</Text>
              <Text style={styles.rowValue}>{user?.year_level}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>Bio</Text>
              <Text style={styles.rowValue}>{user?.bio || 'No bio added yet.'}</Text>
            </View>
          </>
        )}
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={20} color="#ffffff" />
        <Text style={styles.logoutText}>Sign Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 18, backgroundColor: '#eef2ff', flexGrow: 1 },
  headerCard: {
    backgroundColor: '#4f46e5',
    borderRadius: 18,
    padding: 22,
    alignItems: 'center',
    marginBottom: 14,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#312e81',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  name: { fontSize: 21, fontWeight: 'bold', color: '#ffffff' },
  email: { fontSize: 13, color: '#e0e7ff', marginTop: 2 },
  subInfo: { fontSize: 13, color: '#c7d2fe', marginTop: 6, fontWeight: '600' },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  statBox: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#c7d2fe',
  },
  statNum: { fontSize: 19, fontWeight: 'bold', color: '#4f46e5' },
  statLbl: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#c7d2fe',
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  cardTitle: { fontSize: 17, fontWeight: 'bold', color: '#1f2937' },
  editLink: { color: '#4f46e5', fontWeight: 'bold' },
  row: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eef2ff',
  },
  rowLabel: { fontSize: 12, color: '#6b7280', fontWeight: '600' },
  rowValue: { fontSize: 15, color: '#1f2937', fontWeight: '600', marginTop: 2 },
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
  saveBtn: {
    backgroundColor: '#4f46e5',
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 16,
  },
  saveBtnText: { color: '#ffffff', fontWeight: 'bold', fontSize: 15 },
  logoutBtn: {
    flexDirection: 'row',
    gap: 8,
    backgroundColor: '#dc2626',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
  },
  logoutText: { color: '#ffffff', fontWeight: 'bold', fontSize: 15 },
});
