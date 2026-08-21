import React, { useState } from 'react';
import { View, Text, StyleSheet, Button, TextInput, ScrollView, Alert, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';

export default function ReportIssueScreen({ navigation }) {
  const [issueType, setIssueType] = useState('Work incomplete');
  const [description, setDescription] = useState('');
  const [evidenceUrl, setEvidenceUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const issueTypes = [
    'Work incomplete', 'Poor quality', 'Wrong location', 
    'Missing infrastructure', 'Damaged infrastructure', 'Safety concern', 'Other'
  ];

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.5,
    });
    if (!result.canceled) {
      setEvidenceUrl(result.assets[0].uri);
    }
  };

  const submitReport = async () => {
    setLoading(true);
    let { status } = await Location.requestForegroundPermissionsAsync();
    let coords = { latitude: 0, longitude: 0 };
    if (status === 'granted') {
      try {
        const loc = await Location.getCurrentPositionAsync({});
        coords = loc.coords;
      } catch(e) {}
    }

    // Prepare payload for firebase
    const payload = {
      projectId: "mock_project_123",
      citizenId: "mock_citizen_456",
      issueType,
      description,
      media: evidenceUrl,
      latitude: coords.latitude,
      longitude: coords.longitude,
      status: 'Submitted',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Firebase addition logic would go here.
    Alert.alert("Submitted", "Your report has been submitted.");
    navigation.navigate('ReportsTab');
    setLoading(false);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Issue Type</Text>
      <View style={styles.buttonGroup}>
        {issueTypes.map(type => (
          <View key={type} style={{ margin: 5 }}>
            <Button 
               title={type} 
               color={issueType === type ? 'green' : '#007bff'}
               onPress={() => setIssueType(type)} 
             />
          </View>
        ))}
      </View>

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={styles.input}
        multiline
        value={description}
        onChangeText={setDescription}
        placeholder="Enter description..."
      />

      <Text style={styles.label}>Photo/Video Evidence</Text>
      <Button title="Upload Media" onPress={pickImage} />
      {evidenceUrl && <Image source={{uri: evidenceUrl}} style={styles.previewImage} />}

      <View style={styles.submitContainer}>
        <Button title={loading ? "Submitting..." : "Submit Report"} color="green" onPress={submitReport} disabled={loading} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: '#f5f5f5' },
  label: { fontSize: 16, fontWeight: 'bold', marginTop: 15, marginBottom: 5 },
  buttonGroup: { flexDirection: 'row', flexWrap: 'wrap' },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 10, borderRadius: 5, height: 100, textAlignVertical: 'top', backgroundColor: '#fff' },
  previewImage: { width: '100%', height: 200, marginTop: 15, borderRadius: 8 },
  submitContainer: { marginTop: 30 }
});
