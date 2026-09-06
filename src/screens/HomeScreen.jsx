import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, Dimensions, Image } from 'react-native';
import * as Haptics from 'expo-haptics';
import i18n from '../i18n';

const { width } = Dimensions.get('window');

const MOCK_FEED = [
  { 
    id: '1', 
    user: 'Ramesh Singh', 
    userInitial: 'RS',
    action: 'verified', 
    project: 'NH-44 Highway Maintenance', 
    location: 'Gwalior Center • 1.2 km away', 
    time: '2 hours ago',
    image: 'https://via.placeholder.com/400x200.png/E5E7EB/9CA3AF?text=Road+Maintenance',
    status: 'Verified',
    upvotes: 24,
    comments: 5
  },
  { 
    id: '2', 
    user: 'Priya Sharma', 
    userInitial: 'PS',
    action: 'reported an issue at', 
    project: 'Primary School Renovation', 
    location: 'Lashkar • 3.0 km away', 
    time: '5 hours ago',
    image: 'https://via.placeholder.com/400x200.png/FEE2E2/EF4444?text=Broken+Wall',
    status: 'Needs Attention',
    upvotes: 89,
    comments: 12
  },
];

export default function HomeScreen({ navigation }) {
  const [search, setSearch] = useState('');
  
  const handlePress = (item) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    navigation.navigate('ProjectDetails', { projectId: item.id });
  };

  const handleUpvote = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const renderItem = ({ item }) => (
    <View style={styles.feedCard}>
      {/* Feed Header */}
      <View style={styles.feedHeader}>
        <View style={styles.userAvatar}><Text style={styles.userAvatarText}>{item.userInitial}</Text></View>
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{item.user} <Text style={styles.actionText}>{item.action}</Text></Text>
          <Text style={styles.timeLocationText}>{item.time} • {item.location}</Text>
        </View>
      </View>

      {/* Feed Body */}
      <TouchableOpacity activeOpacity={0.9} onPress={() => handlePress(item)}>
        <Text style={styles.projectTitle}>{item.project}</Text>
        <Image source={{ uri: item.image }} style={styles.feedImage} borderRadius={12} />
      </TouchableOpacity>

      {/* Feed Footer (Social Actions) */}
      <View style={styles.feedFooter}>
        <View style={[styles.statusBadge, item.status === 'Verified' ? styles.badgeActive : styles.badgeWarning]}>
          <Text style={[styles.statusText, item.status === 'Verified' ? {color: '#065F46'} : {color: '#92400E'}]}>{item.status}</Text>
        </View>
        <View style={styles.socialActions}>
          <TouchableOpacity style={styles.actionBtn} onPress={handleUpvote}>
             <Text style={styles.actionEmoji}>👍</Text>
             <Text style={styles.actionCount}>{item.upvotes}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
             <Text style={styles.actionEmoji}>💬</Text>
             <Text style={styles.actionCount}>{item.comments}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.topHeader}>
        <Text style={styles.headerTitle}>{i18n.t('home.title') || 'Jan Verify'}</Text>
        <TouchableOpacity style={styles.profileIcon} onPress={() => {
            Haptics.selectionAsync();
            navigation.navigate('Profile');
        }}>
          <Text style={styles.profileInitials}>JV</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Community Feed</Text>
        <Text style={styles.sectionSubtitle}>See what your neighbors are auditing</Text>
      </View>
      
      <FlatList 
        data={MOCK_FEED}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' }, // slightly darker background to make cards pop
  topHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 60, paddingBottom: 15, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
  headerTitle: { fontSize: 28, fontWeight: '800', color: '#111827', letterSpacing: -0.5 },
  profileIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#E0F2FE', justifyContent: 'center', alignItems: 'center' },
  profileInitials: { color: '#0284C7', fontWeight: 'bold', fontSize: 16 },
  sectionHeader: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 10 },
  sectionTitle: { fontSize: 22, fontWeight: '800', color: '#1F2937' },
  sectionSubtitle: { fontSize: 14, color: '#6B7280', marginTop: 4 },
  listContainer: { paddingHorizontal: 20, paddingBottom: 40 },
  
  // Feed Card Styling
  feedCard: { backgroundColor: '#fff', padding: 16, borderRadius: 16, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 3 },
  feedHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  userAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#3B82F6', justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  userAvatarText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  userInfo: { flex: 1 },
  userName: { fontSize: 15, fontWeight: '700', color: '#111827' },
  actionText: { fontWeight: '400', color: '#4B5563' },
  timeLocationText: { fontSize: 12, color: '#9CA3AF', marginTop: 2 },
  projectTitle: { fontSize: 17, fontWeight: '700', color: '#1F2937', marginBottom: 12 },
  feedImage: { width: '100%', height: 180, backgroundColor: '#F3F4F6', marginBottom: 16 },
  feedFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#F3F4F6', paddingTop: 12 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
  badgeActive: { backgroundColor: '#D1FAE5' },
  badgeWarning: { backgroundColor: '#FEF3C7' },
  statusText: { fontSize: 12, fontWeight: '700' },
  socialActions: { flexDirection: 'row' },
  actionBtn: { flexDirection: 'row', alignItems: 'center', marginLeft: 16, backgroundColor: '#F3F4F6', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20 },
  actionEmoji: { fontSize: 14, marginRight: 4 },
  actionCount: { fontSize: 13, fontWeight: '600', color: '#4B5563' }
});
