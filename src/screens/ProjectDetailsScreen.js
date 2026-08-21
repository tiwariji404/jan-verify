import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import i18n from '../i18n';

export default function ProjectDetailsScreen({ navigation, route }) {
  const { projectId } = route.params || {};

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Project {projectId}</Text>
      
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>{i18n.t('project.verificationIndicator')}</Text>
        <Text style={styles.score}>78 / 100</Text>
      </View>

      <View style={[styles.card, { borderLeftWidth: 5, borderLeftColor: '#f44336' }]}>
        <Text style={styles.sectionTitle}>{i18n.t('project.attention')}</Text>
        <Text style={styles.attention}>{i18n.t('project.highAttention')}</Text>
        <Text style={styles.attentionDesc}>Multiple verification issues have been reported for this project.</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Timeline Evidence</Text>
        <View style={styles.timelineRow}>
          <Text>{i18n.t('project.before')}</Text>
          <Text>{i18n.t('project.during')}</Text>
          <Text>{i18n.t('project.after')}</Text>
        </View>
        <Text style={styles.timelineSubtitle}>Select images for side-by-side comparison.</Text>
      </View>
      
      <TouchableOpacity 
        style={styles.verifyBtn}
        onPress={() => navigation.navigate('VerifyProject', { projectId })}
      >
        <Text style={styles.verifyText}>{i18n.t('project.verifyProject')}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: { backgroundColor: '#fff', padding: 15, borderRadius: 10, elevation: 2, marginBottom: 15 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 10, color: '#333' },
  score: { fontSize: 32, fontWeight: 'bold', color: '#4caf50', textAlign: 'center' },
  attention: { fontSize: 18, color: '#f44336', fontWeight: 'bold' },
  attentionDesc: { marginTop: 5, color: '#666' },
  timelineRow: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 10 },
  timelineSubtitle: { fontSize: 12, color: '#888', textAlign: 'center' },
  verifyBtn: { backgroundColor: '#2e7d32', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10, marginBottom: 40 },
  verifyText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});
