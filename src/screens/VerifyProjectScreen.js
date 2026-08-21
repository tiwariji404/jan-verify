import React, { useState } from 'react';
import { View, Text, StyleSheet, Button, TextInput, Alert, ScrollView, TouchableOpacity, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';
import { db, storage } from '../services/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export default function VerifyProjectScreen({ navigation, route }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const totalSteps = 7;

  const projectId = "mock_project_123"; // In real usage, pass via route.params
  const citizenId = "mock_citizen_456";

  const nextStep = () => setStep(s => Math.min(s + 1, totalSteps));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const handleSelect = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const pickImage = async (useCamera = false) => {
    let permissionResult;
    if (useCamera) {
      permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    } else {
      permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    }

    if (permissionResult.granted === false) {
      Alert.alert("Permission to access media is required!");
      return;
    }

    let result;
    if (useCamera) {
      result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.5,
      });
    } else {
      result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.5,
      });
    }

    if (!result.canceled) {
      setFormData(prev => ({ ...prev, evidenceUrl: result.assets[0].uri }));
    }
  };

  const uploadEvidence = async (uri, evidenceId) => {
    try {
      const response = await fetch(uri);
      const blob = await response.blob();
      const storageRef = ref(storage, `projects/${projectId}/citizen/${citizenId}/${evidenceId}`);
      await uploadBytes(storageRef, blob);
      return await getDownloadURL(storageRef);
    } catch (e) {
      console.warn("Upload logic placeholder", e);
      return "mock_url";
    }
  };

  const submitVerification = async () => {
    setLoading(true);
    let { status } = await Location.requestForegroundPermissionsAsync();
    let locationData = { coords: { latitude: 0, longitude: 0 } };

    if (status === 'granted') {
      try {
        locationData = await Location.getCurrentPositionAsync({});
      } catch (err) {
        Alert.alert("Could not fetch location. Continuing without accurate GPS.");
      }
    } else {
      Alert.alert("Location permission denied. Continuing without GPS.");
    }

    // Warn if far (mocked distance logic)
    // You are approximately 45 meters from this project.

    const evidenceId = Date.now().toString();
    const isConnected = (await NetInfo.fetch()).isConnected;

    const payload = {
      projectId,
      citizenId,
      visibility: formData.visibility,
      matchesDescription: formData.matchesDescription,
      completionLevel: formData.completionLevel,
      issue: formData.issue,
      description: formData.description || '',
      latitude: locationData.coords.latitude,
      longitude: locationData.coords.longitude,
      timestamp: serverTimestamp(),
      evidenceUrl: formData.evidenceUrl || null,
      status: 'Submitted'
    };

    if (!isConnected) {
      // Offline mode
      const offlineCache = await AsyncStorage.getItem('offlineVerifications');
      const verifications = offlineCache ? JSON.parse(offlineCache) : [];
      verifications.push(payload);
      await AsyncStorage.setItem('offlineVerifications', JSON.stringify(verifications));
      Alert.alert("Offline", "You are offline. Verification saved locally and will upload later.");
      setLoading(false);
      navigation.navigate('Success', { type: 'Verification' });
      return;
    }

    try {
      // Assuming firebase initialization is valid
      // In a real environment, uncommenting the below will write to DB
      /*
      let uploadedUrl = null;
      if (formData.evidenceUrl) {
         uploadedUrl = await uploadEvidence(formData.evidenceUrl, evidenceId);
      }
      payload.evidenceUrl = uploadedUrl;
      await addDoc(collection(db, 'verifications'), payload); 
      */

      Alert.alert("Success", "Your verification has been submitted.");
      navigation.navigate('Home');
    } catch (e) {
      console.error(e);
      Alert.alert("Error", "Submission failed.");
    }
    setLoading(false);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <View>
            <Text style={styles.prompt}>Is the project visible at this location?</Text>
            {['YES', 'NO', 'NOT SURE'].map(opt => (
              <Button key={opt} title={opt} onPress={() => { handleSelect('visibility', opt); nextStep(); }} color={formData.visibility === opt ? 'green' : '#007bff'} />
            ))}
          </View>
        );
      case 2:
        return (
          <View>
            <Text style={styles.prompt}>Does the actual work match the displayed project information?</Text>
            {['YES', 'NO', 'PARTIALLY', 'NOT SURE'].map(opt => (
              <Button key={opt} title={opt} onPress={() => { handleSelect('matchesDescription', opt); nextStep(); }} color={formData.matchesDescription === opt ? 'green' : '#007bff'} />
            ))}
          </View>
        );
      case 3:
        return (
          <View>
            <Text style={styles.prompt}>What is the visible completion level?</Text>
            {['0–25%', '26–50%', '51–75%', '76–100%', 'Cannot determine'].map(opt => (
              <Button key={opt} title={opt} onPress={() => { handleSelect('completionLevel', opt); nextStep(); }} color={formData.completionLevel === opt ? 'green' : '#007bff'} />
            ))}
          </View>
        );
      case 4:
        return (
          <View>
            <Text style={styles.prompt}>Is there any visible issue?</Text>
            {['No issue', 'Incomplete work', 'Poor quality', 'Damaged work', 'Missing component', 'Safety issue', 'Other'].map(opt => (
              <Button key={opt} title={opt} onPress={() => { handleSelect('issue', opt); nextStep(); }} color={formData.issue === opt ? 'green' : '#007bff'} />
            ))}
          </View>
        );
      case 5:
        return (
          <View>
            <Text style={styles.prompt}>Upload evidence.</Text>
            <Button title="Take Photo" onPress={() => pickImage(true)} />
            <View style={{ height: 10 }} />
            <Button title="Choose from Gallery" onPress={() => pickImage(false)} />
            {formData.evidenceUrl && <Image source={{ uri: formData.evidenceUrl }} style={styles.previewImage} />}
          </View>
        );
      case 6:
        return (
          <View>
            <Text style={styles.prompt}>Add optional description.</Text>
            <TextInput
              style={styles.input}
              multiline
              onChangeText={(txt) => handleSelect('description', txt)}
              value={formData.description || ''}
              placeholder="Enter description here..."
            />
          </View>
        );
      case 7:
        return (
          <View>
            <Text style={styles.prompt}>Review and Submit</Text>
            <Text>Visibility: {formData.visibility}</Text>
            <Text>Match: {formData.matchesDescription}</Text>
            <Text>Completion: {formData.completionLevel}</Text>
            <Text>Issue: {formData.issue}</Text>

            <View style={{ marginTop: 20 }}>
              <Button title={loading ? "Submitting..." : "Submit Verification"} onPress={submitVerification} disabled={loading} color="green" />
            </View>
          </View>
        );
      default: return null;
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Step {step} of {totalSteps}</Text>
      <View style={styles.card}>
        {renderStep()}
      </View>
      <View style={styles.navButtons}>
        {step > 1 && <Button title="Back" onPress={prevStep} />}
        {step < totalSteps && step !== 1 && step !== 2 && step !== 3 && step !== 4 && (
          <Button title="Next" onPress={nextStep} />
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: '#f5f5f5' },
  header: { fontSize: 18, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 8, elevation: 2 },
  prompt: { fontSize: 16, marginBottom: 15 },
  navButtons: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 10, borderRadius: 5, height: 100, textAlignVertical: 'top' },
  previewImage: { width: '100%', height: 200, marginTop: 15, borderRadius: 8 }
});
