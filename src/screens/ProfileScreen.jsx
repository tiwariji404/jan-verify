import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity, ScrollView, Image } from 'react-native';
import * as Haptics from 'expo-haptics';
import i18n, { changeLanguage } from '../i18n';

export default function ProfileScreen({ navigation }) {
  const [lang, setLang] = useState(i18n.locale);
  
  const toggleLanguage = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const newLang = lang === 'en' ? 'hi' : 'en';
    await changeLanguage(newLang);
    setLang(newLang);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.profileHeader}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>JV</Text>
        </View>
        <Text style={styles.userName}>Rahul Sharma</Text>
        <Text style={styles.userTitle}>Level 3 • Civic Hero</Text>
      </View>

      <View style={styles.statsCard}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>850</Text>
          <Text style={styles.statLabel}>Trust Score</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>12</Text>
          <Text style={styles.statLabel}>Verifications</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>Rank #4</Text>
          <Text style={styles.statLabel}>In Gwalior</Text>
        </View>
      </View>

      <View style={styles.levelContainer}>
        <View style={styles.levelHeader}>
          <Text style={styles.levelSubtitle}>Next Level: Master Auditor</Text>
          <Text style={styles.levelSubtitle}>150 pts needed</Text>
        </View>
        <View style={styles.progressBarBg}>
          <View style={[styles.progressBarFill, { width: '85%' }]} />
        </View>
      </View>

      <Text style={styles.sectionTitle}>Unlocked Badges</Text>
      <View style={styles.badgesContainer}>
        <View style={styles.badgeWrapper}>
          <View style={[styles.badgeCircle, { backgroundColor: '#FEF3C7' }]}>
             <Text style={styles.badgeEmoji}>🦅</Text>
          </View>
          <Text style={styles.badgeLabel}>Eagle Eye</Text>
        </View>
        <View style={styles.badgeWrapper}>
          <View style={[styles.badgeCircle, { backgroundColor: '#D1FAE5' }]}>
             <Text style={styles.badgeEmoji}>📸</Text>
          </View>
          <Text style={styles.badgeLabel}>Snap Pro</Text>
        </View>
        <View style={styles.badgeWrapper}>
          <View style={[styles.badgeCircle, { backgroundColor: '#DBEAFE' }]}>
             <Text style={styles.badgeEmoji}>🛡️</Text>
          </View>
          <Text style={styles.badgeLabel}>Protector</Text>
        </View>
      </View>

      <View style={styles.settingsSection}>
        <Text style={styles.sectionTitle}>Settings</Text>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>{i18n.t('profile.language') || 'App Language'} (EN / HI)</Text>
          <Switch value={lang === 'hi'} onValueChange={toggleLanguage} trackColor={{ true: '#10B981', false: '#D1D5DB' }} />
        </View>
      </View>
      
      <TouchableOpacity style={styles.logoutButton} onPress={() => {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        navigation.replace('Auth');
      }}>
        <Text style={styles.logoutText}>{i18n.t('profile.logout') || 'Log Out'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: '#F8F9FA' },
  profileHeader: { alignItems: 'center', marginTop: 20, marginBottom: 25 },
  avatarContainer: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#10B981', justifyContent: 'center', alignItems: 'center', shadowColor: '#10B981', shadowOpacity: 0.4, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 6 },
  avatarText: { fontSize: 32, fontWeight: 'bold', color: '#fff' },
  userName: { fontSize: 24, fontWeight: '800', color: '#111827', marginTop: 15 },
  userTitle: { fontSize: 16, color: '#10B981', fontWeight: '600', marginTop: 4 },
  statsCard: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 16, paddingVertical: 20, paddingHorizontal: 10, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 3, marginBottom: 25 },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 20, fontWeight: '800', color: '#111827' },
  statLabel: { fontSize: 12, color: '#6B7280', marginTop: 4, fontWeight: '500' },
  statDivider: { width: 1, backgroundColor: '#E5E7EB', marginVertical: 5 },
  levelContainer: { marginBottom: 30 },
  levelHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  levelSubtitle: { fontSize: 13, color: '#4B5563', fontWeight: '600' },
  progressBarBg: { width: '100%', height: 10, backgroundColor: '#E5E7EB', borderRadius: 5 },
  progressBarFill: { height: 10, backgroundColor: '#3B82F6', borderRadius: 5 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1F2937', marginBottom: 15 },
  badgesContainer: { flexDirection: 'row', justifyContent: 'flex-start', marginBottom: 30 },
  badgeWrapper: { alignItems: 'center', marginRight: 20 },
  badgeCircle: { width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  badgeEmoji: { fontSize: 28 },
  badgeLabel: { fontSize: 12, fontWeight: '600', color: '#4B5563' },
  settingsSection: { marginBottom: 30 },
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', padding: 18, borderRadius: 12, shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 5, elevation: 2 },
  settingLabel: { fontSize: 16, fontWeight: '500', color: '#374151' },
  logoutButton: { backgroundColor: '#FEE2E2', paddingVertical: 16, borderRadius: 12, alignItems: 'center', shadowColor: '#EF4444', shadowOpacity: 0.1, shadowOffset: { width: 0, height: 2 }, elevation: 1 },
  logoutText: { color: '#DC2626', fontSize: 16, fontWeight: '700' }
});
