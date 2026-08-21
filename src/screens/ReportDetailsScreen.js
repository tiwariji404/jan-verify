import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function ReportDetailsScreen({ route }) {
  const { item, type } = route.params || {};

  if (!item) return <Text>No details available.</Text>;

  const timeline = [
    { status: 'Submitted', active: true },
    { status: 'Under Review', active: item.status !== 'Submitted' },
    { status: 'Assigned', active: ['Assigned', 'Verified', 'Resolved'].includes(item.status) },
    { status: 'Verified', active: ['Verified', 'Resolved'].includes(item.status) },
    { status: 'Resolved', active: item.status === 'Resolved' }
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{item.projectName}</Text>
      <Text style={styles.date}>Submitted on {item.date}</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Details</Text>
        {type === 'report' ? (
          <Text>Issue: {item.issue}</Text>
        ) : (
          <Text>Result: {item.result}</Text>
        )}
        <Text>Current Status: {item.status}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Timeline</Text>
        {timeline.map((t, idx) => (
          <View key={idx} style={styles.timelineItem}>
            <View style={[styles.dot, t.active && styles.activeDot]} />
            <Text style={[styles.timelineText, t.active && styles.activeTimelineText]}>{t.status}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 22, fontWeight: 'bold' },
  date: { color: 'gray', marginBottom: 20 },
  section: { backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 20 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 10, borderBottomWidth: 1, borderBottomColor: '#eee', paddingBottom: 5 },
  timelineItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  dot: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#ddd', marginRight: 10 },
  activeDot: { backgroundColor: 'green' },
  timelineText: { color: '#888' },
  activeTimelineText: { color: '#000', fontWeight: 'bold' }
});
