import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';

const mockNotifications = [
  { id: '1', title: 'Verification Submitted', message: 'Your verification was submitted.', read: false },
  { id: '2', title: 'Report Under Review', message: 'Your report is now under review.', read: true },
  { id: '3', title: 'Report Resolved', message: 'Your report has been resolved.', read: true },
];

export default function NotificationsScreen() {
  const renderItem = ({ item }) => (
    <TouchableOpacity style={[styles.card, !item.read && styles.unreadCard]}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.message}>{item.message}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList 
        data={mockNotifications}
        renderItem={renderItem}
        keyExtractor={i => i.id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  card: { backgroundColor: '#fff', padding: 15, marginHorizontal: 15, marginTop: 10, borderRadius: 8 },
  unreadCard: { borderLeftWidth: 4, borderLeftColor: 'green' },
  title: { fontSize: 16, fontWeight: 'bold' },
  message: { color: 'gray', marginTop: 5 }
});
