import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ProjectsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>All Projects</Text>
      <Text>Global project search and complex filters placeholder.</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, alignItems: 'center', justifyContent: 'center' },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 }
});
