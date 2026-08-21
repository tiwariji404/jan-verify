import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity } from 'react-native';
import i18n from '../i18n';

const MOCK_PROJECTS = [
  { id: '1', name: 'NH-44 Highway Maintenance', location: 'Gwalior', status: 'Ongoing', attention: 'High', distance: '1.2 km' },
  { id: '2', name: 'Primary School Renovation', location: 'Lashkar', status: 'Needs Verification', attention: 'Medium', distance: '3.0 km' },
];

export default function HomeScreen({ navigation }) {
  const [search, setSearch] = useState('');
  
  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => navigation.navigate('ProjectDetails', { projectId: item.id })}
    >
      <Text style={styles.title}>{item.name}</Text>
      <Text style={styles.subtitle}>{item.location} • {item.distance}</Text>
      <Text style={styles.status}>{item.status}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{i18n.t('home.title')}</Text>
      
      <TextInput 
        style={styles.searchBar}
        placeholder={i18n.t('home.searchPlaceholder')}
        value={search}
        onChangeText={setSearch}
      />
      
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{i18n.t('home.nearbyProjects')}</Text>
      </View>
      
      <FlatList 
        data={MOCK_PROJECTS}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 15 },
  header: { fontSize: 22, fontWeight: 'bold', color: '#2e7d32', marginBottom: 15 },
  searchBar: { backgroundColor: '#fff', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#eee', marginBottom: 20 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  sectionTitle: { fontSize: 18, fontWeight: '600' },
  card: { backgroundColor: '#fff', padding: 15, borderRadius: 10, elevation: 1, marginBottom: 15 },
  title: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  subtitle: { color: '#666', fontSize: 14, marginBottom: 8 },
  status: { color: '#e65100', fontWeight: 'bold' }
});
