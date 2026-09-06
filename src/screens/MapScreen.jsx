import React, { useRef, useState, useMemo, useCallback } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Dimensions } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import BottomSheet from '@gorhom/bottom-sheet';
import * as Haptics from 'expo-haptics';

const { width, height } = Dimensions.get('window');

const MOCK_MAP_PROJECTS = [
  { id: '1', name: 'NH-44 Highway Maintenance', location: 'Gwalior Center', status: 'Ongoing', lat: 26.2185, lng: 78.1820, progress: '40%' },
  { id: '2', name: 'Primary School Renovation', location: 'Lashkar', status: 'Needs Verification', lat: 26.2050, lng: 78.1630, progress: '85%' },
];

export default function MapScreen({ navigation }) {
  const bottomSheetRef = useRef(null);
  const snapPoints = useMemo(() => ['25%', '50%'], []);
  const [selectedProject, setSelectedProject] = useState(null);

  const handleMarkerPress = useCallback((project) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSelectedProject(project);
    bottomSheetRef.current?.snapToIndex(1);
  }, []);

  const handleVerifyPress = () => {
    if (selectedProject) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      navigation.navigate('ProjectDetails', { projectId: selectedProject.id });
    }
  };

  return (
    <View style={styles.container}>
      <MapView 
        style={styles.map}
        initialRegion={{
          latitude: 26.2120,
          longitude: 78.1750,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {MOCK_MAP_PROJECTS.map(proj => (
          <Marker
            key={proj.id}
            coordinate={{ latitude: proj.lat, longitude: proj.lng }}
            onPress={() => handleMarkerPress(proj)}
          >
            <View style={[styles.markerBody, proj.status === 'Needs Verification' ? styles.markerWarning : styles.markerActive]}>
              <View style={styles.markerInner} />
            </View>
          </Marker>
        ))}
      </MapView>

      <BottomSheet
        ref={bottomSheetRef}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose={false}
        backgroundStyle={styles.bottomSheetBg}
      >
        <View style={styles.sheetContent}>
          {selectedProject ? (
            <>
              <View style={styles.sheetHeader}>
                <Text style={styles.sheetTitle}>{selectedProject.name}</Text>
                <View style={[styles.statusBadge, selectedProject.status === 'Needs Verification' ? styles.badgeWarning : styles.badgeActive]}>
                  <Text style={styles.statusText}>{selectedProject.status}</Text>
                </View>
              </View>
              
              <Text style={styles.sheetLocation}>{selectedProject.location}</Text>
              
              <View style={styles.progressContainer}>
                <Text style={styles.progressLabel}>Completion: {selectedProject.progress}</Text>
                <View style={styles.progressBarBg}>
                  <View style={[styles.progressBarFill, { width: selectedProject.progress }]} />
                </View>
              </View>
              
              <TouchableOpacity style={styles.verifyBtn} onPress={handleVerifyPress}>
                <Text style={styles.verifyBtnText}>Verify This Project</Text>
              </TouchableOpacity>
            </>
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>Explore Map</Text>
              <Text style={styles.emptySubtitle}>Tap any marker on the map to see project details and start your verification.</Text>
            </View>
          )}
        </View>
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f0f0' },
  map: { width: '100%', height: '100%' },
  markerBody: { width: 30, height: 30, borderRadius: 15, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 5 },
  markerWarning: { backgroundColor: 'rgba(245, 158, 11, 0.3)' },
  markerActive: { backgroundColor: 'rgba(16, 185, 129, 0.3)' },
  markerInner: { width: 14, height: 14, borderRadius: 7, backgroundColor: '#fff', borderWidth: 3, borderColor: '#1F2937' },
  bottomSheetBg: { backgroundColor: '#fff', borderRadius: 24, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10 },
  sheetContent: { padding: 24, flex: 1 },
  emptyState: { alignItems: 'center', justifyContent: 'center', flex: 1, paddingHorizontal: 20 },
  emptyTitle: { fontSize: 20, fontWeight: '700', color: '#111827', marginBottom: 10 },
  emptySubtitle: { fontSize: 16, color: '#6B7280', textAlign: 'center', lineHeight: 22 },
  sheetHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 },
  sheetTitle: { fontSize: 22, fontWeight: '800', color: '#111827', flex: 1, marginRight: 10, lineHeight: 28 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
  badgeWarning: { backgroundColor: '#FEF3C7' },
  badgeActive: { backgroundColor: '#D1FAE5' },
  statusText: { fontSize: 12, fontWeight: '700', color: '#92400E', textTransform: 'uppercase' },
  sheetLocation: { fontSize: 16, color: '#6B7280', marginBottom: 20 },
  progressContainer: { marginBottom: 30 },
  progressLabel: { fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8 },
  progressBarBg: { width: '100%', height: 8, backgroundColor: '#F3F4F6', borderRadius: 4 },
  progressBarFill: { height: 8, backgroundColor: '#3B82F6', borderRadius: 4 },
  verifyBtn: { backgroundColor: '#10B981', paddingVertical: 16, borderRadius: 12, alignItems: 'center', shadowColor: '#10B981', shadowOpacity: 0.3, shadowOffset: { width: 0, height: 4 }, shadowRadius: 8, elevation: 4 },
  verifyBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' }
});
