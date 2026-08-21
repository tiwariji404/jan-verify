import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';

const mockReports = [
  { id: '1', projectName: 'Highway A1', issue: 'Pothole', date: '2026-08-15', status: 'Under Review' },
  { id: '2', projectName: 'School repair', issue: 'Missing roof', date: '2026-08-16', status: 'Submitted' }
];

const mockVerifications = [
  { id: '1', projectName: 'Highway A1', result: 'YES', date: '2026-08-14', status: 'Verified' }
];

export default function MyReportsScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('reports'); // 'reports' or 'verifications'

  const navigateToDetails = (item, type) => {
    navigation.navigate('ReportDetails', { item, type });
  };

  const renderReportItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => navigateToDetails(item, 'report')}>
      <Text style={styles.title}>{item.projectName}</Text>
      <Text>Issue: {item.issue}</Text>
      <Text>Date: {item.date}</Text>
      <Text style={styles.status}>Status: {item.status}</Text>
    </TouchableOpacity>
  );

  const renderVerificationItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => navigateToDetails(item, 'verification')}>
      <Text style={styles.title}>{item.projectName}</Text>
      <Text>Result: {item.result}</Text>
      <Text>Date: {item.date}</Text>
      <Text style={styles.status}>Status: {item.status}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'reports' && styles.activeTab]} 
          onPress={() => setActiveTab('reports')}
        >
          <Text style={activeTab === 'reports' ? styles.activeTabText : styles.tabText}>My Reports</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'verifications' && styles.activeTab]} 
          onPress={() => setActiveTab('verifications')}
        >
          <Text style={activeTab === 'verifications' ? styles.activeTabText : styles.tabText}>My Verifications</Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'reports' ? (
        <FlatList data={mockReports} renderItem={renderReportItem} keyExtractor={i => i.id} />
      ) : (
        <FlatList data={mockVerifications} renderItem={renderVerificationItem} keyExtractor={i => i.id} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  tabContainer: { flexDirection: 'row', backgroundColor: '#fff', elevation: 2 },
  tab: { flex: 1, padding: 15, alignItems: 'center' },
  activeTab: { borderBottomWidth: 3, borderBottomColor: 'green' },
  tabText: { color: '#666', fontWeight: 'bold' },
  activeTabText: { color: 'green', fontWeight: 'bold' },
  card: { backgroundColor: '#fff', padding: 15, marginHorizontal: 10, marginTop: 10, borderRadius: 8, elevation: 1 },
  title: { fontSize: 16, fontWeight: 'bold', marginBottom: 5 },
  status: { color: 'green', marginTop: 5, fontWeight: 'bold' }
});
