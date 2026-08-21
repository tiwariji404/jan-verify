import React from 'react';
import { View, StyleSheet, Text } from 'react-native';

export default function MapScreen() {
  return (
    <View style={styles.container}>
      {/* react-native-maps placeholder */}
      <View style={styles.mapMock}>
        <Text>Map View Placeholder</Text>
        <Text>Shows clustered projects</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#e0e0e0' },
  mapMock: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});
