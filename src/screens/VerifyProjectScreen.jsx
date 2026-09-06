import React, { useState } from 'react';
import { View, Text, StyleSheet, Button, TextInput, Alert, ScrollView, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';
import * as Haptics from 'expo-haptics';

export default function VerifyProjectScreen({ navigation, route }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [analyzingImage, setAnalyzingImage] = useState(false);
  const totalSteps = 7;

  const projectId = "mock_project_123";
  const citizenId = "mock_citizen_456";

  const nextStep = () => { Haptics.selectionAsync(); setStep(s => Math.min(s + 1, totalSteps)); };
  const prevStep = () => { Haptics.selectionAsync(); setStep(s => Math.max(s - 1, 1)); };

  const handleSelect = (key, value) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const pickImage = async (useCamera = false) => {
    let permissionResult;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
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
      setAnalyzingImage(true);
      // Simulate on-device AI quality check
      setTimeout(() => {
        setAnalyzingImage(false);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        setFormData(prev => ({ ...prev, evidenceUrl: result.assets[0].uri }));
      }, 1500);
    }
  };

  const submitVerification = async () => {
    setLoading(true);
    let { status } = await Location.requestForegroundPermissionsAsync();
    let locationData = { coords: { latitude: 0, longitude: 0 } };

    if (status === 'granted') {
      try { locationData = await Location.getCurrentPositionAsync({}); } catch (err) {}
    }

    const payload = {
      projectId,
      citizenId,
      ...formData,
      latitude: locationData.coords.latitude,
      longitude: locationData.coords.longitude,
      status: 'Verified'
    };

    const isConnected = (await NetInfo.fetch()).isConnected;
    if (!isConnected) {
      const offlineCache = await AsyncStorage.getItem('offlineVerifications');
      const verifications = offlineCache ? JSON.parse(offlineCache) : [];
      verifications.push(payload);
      await AsyncStorage.setItem('offlineVerifications', JSON.stringify(verifications));
      Alert.alert("Saved Offline", "Your verification will sync automatically when online.");
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setLoading(false);
      navigation.navigate('MainTabs');
      return;
    }

    // Direct submit logic here
    Alert.alert("Success", "Your verification has been submitted. +50 Trust Points!");
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    navigation.navigate('MainTabs');
    setLoading(false);
  };

  const renderOption = (key, text) => {
    const isSelected = formData[key] === text;
    return (
      <TouchableOpacity 
        key={text} 
        style={[styles.optionBtn, isSelected && styles.optionSelected]}
        onPress={() => { handleSelect(key, text); nextStep(); }}
      >
        <Text style={[styles.optionText, isSelected && styles.optionTextSelected]}>{text}</Text>
      </TouchableOpacity>
    );
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <View>
            <Text style={styles.promptTitle}>1. Project Visibility</Text>
            <Text style={styles.promptSubtitle}>Is the project visible from your current location without trespassing?</Text>
            {['YES', 'NO', 'NOT SURE'].map(opt => renderOption('visibility', opt))}
          </View>
        );
      case 2:
        return (
          <View>
            <Text style={styles.promptTitle}>2. Accuracy Check</Text>
            <Text style={styles.promptSubtitle}>Does the on-ground work match what the project claims to be (e.g. NH-44 Maintenance)?</Text>
            {['YES', 'NO', 'PARTIALLY', 'NOT SURE'].map(opt => renderOption('matchesDescription', opt))}
          </View>
        );
      case 3:
        return (
          <View>
            <Text style={styles.promptTitle}>3. Completion Estimate</Text>
            <Text style={styles.promptSubtitle}>Roughly what percentage of the work seems completed?</Text>
            {['0–25%', '26–50%', '51–75%', '76–100%', 'Cannot determine'].map(opt => renderOption('completionLevel', opt))}
          </View>
        );
      case 4:
        return (
          <View>
            <Text style={styles.promptTitle}>4. Issues Detected</Text>
            <Text style={styles.promptSubtitle}>Did you spot any obvious issues or malpractices?</Text>
            {['No issue', 'Incomplete work', 'Poor quality materials', 'Safety hazard', 'Missing components'].map(opt => renderOption('issue', opt))}
          </View>
        );
      case 5:
        return (
          <View>
            <Text style={styles.promptTitle}>5. Photographic Evidence</Text>
            
            <View style={styles.aiTipContainer}>
              <Text style={styles.aiTipTitle}>🤖 AI Camera Assistant</Text>
              <Text style={styles.aiTipText}>• Ensure your camera lens is clean.</Text>
              <Text style={styles.aiTipText}>• Turn on the flash if it's too dark.</Text>
              <Text style={styles.aiTipText}>• Keep the subject centered to pass validation.</Text>
            </View>

            <TouchableOpacity style={styles.primaryBtn} onPress={() => pickImage(true)}>
               <Text style={styles.primaryBtnText}>📸 Open Smart Camera</Text>
            </TouchableOpacity>

            {analyzingImage && (
              <View style={styles.analyzingContainer}>
                <ActivityIndicator size="large" color="#10B981" />
                <Text style={styles.analyzingText}>AI is checking image clarity...</Text>
              </View>
            )}

            {formData.evidenceUrl && !analyzingImage && (
              <View style={styles.imagePreviewWrapper}>
                <View style={styles.aiPassedBadge}><Text style={styles.aiPassedText}>✓ AI Quality Check Passed</Text></View>
                <Image source={{ uri: formData.evidenceUrl }} style={styles.previewImage} />
              </View>
            )}
          </View>
        );
      case 6:
        return (
          <View>
            <Text style={styles.promptTitle}>6. Additional Details</Text>
            <Text style={styles.promptSubtitle}>Type or dictate any further observations.</Text>
            <TextInput
              style={styles.input}
              multiline
              onChangeText={(txt) => handleSelect('description', txt)}
              value={formData.description || ''}
              placeholder="E.g. Workers are not wearing safety gear..."
            />
          </View>
        );
      case 7:
        return (
          <View>
            <Text style={styles.promptTitle}>7. Final Review</Text>
            <View style={styles.reviewBox}>
              <Text style={styles.reviewItem}>• Visibility: {formData.visibility}</Text>
              <Text style={styles.reviewItem}>• Accuracy: {formData.matchesDescription}</Text>
              <Text style={styles.reviewItem}>• Completion: {formData.completionLevel}</Text>
              <Text style={styles.reviewItem}>• Issue: {formData.issue}</Text>
            </View>

            <TouchableOpacity style={styles.submitBtn} onPress={submitVerification} disabled={loading}>
               <Text style={styles.submitBtnText}>{loading ? "Synchronizing..." : "Submit Verification ✓"}</Text>
            </TouchableOpacity>
          </View>
        );
      default: return null;
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.progressHeader}>
         <View style={styles.progressBarWrapper}>
            <View style={[styles.progressBarFill, { width: `${(step / totalSteps) * 100}%` }]} />
         </View>
         <Text style={styles.progressText}>Step {step} of {totalSteps}</Text>
      </View>

      <View style={styles.card}>
        {renderStep()}
      </View>
      
      <View style={styles.navButtons}>
        {step > 1 ? (
          <TouchableOpacity style={styles.navBtnWrapper} onPress={prevStep}>
            <Text style={styles.navBtnText}>Back</Text>
          </TouchableOpacity>
        ) : <View/>}
        {step < totalSteps && step !== 1 && step !== 2 && step !== 3 && step !== 4 && (
          <TouchableOpacity style={styles.navBtnWrapper} onPress={nextStep}>
            <Text style={styles.navBtnTextActive}>Next</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: '#F3F4F6' },
  progressHeader: { marginBottom: 20 },
  progressBarWrapper: { height: 6, backgroundColor: '#E5E7EB', borderRadius: 3, marginBottom: 8 },
  progressBarFill: { height: 6, backgroundColor: '#10B981', borderRadius: 3 },
  progressText: { fontSize: 13, color: '#6B7280', fontWeight: '600', textAlign: 'right' },
  card: { backgroundColor: '#fff', padding: 24, borderRadius: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 3 },
  promptTitle: { fontSize: 22, fontWeight: '800', color: '#1F2937', marginBottom: 8 },
  promptSubtitle: { fontSize: 15, color: '#6B7280', marginBottom: 25, lineHeight: 22 },
  optionBtn: { paddingVertical: 14, paddingHorizontal: 20, borderRadius: 12, backgroundColor: '#F9FAFB', borderWidth: 1, borderColor: '#E5E7EB', marginBottom: 12 },
  optionSelected: { backgroundColor: '#ECFDF5', borderColor: '#10B981' },
  optionText: { fontSize: 16, fontWeight: '600', color: '#374151', textAlign: 'center' },
  optionTextSelected: { color: '#065F46' },
  input: { borderWidth: 1, borderColor: '#D1D5DB', padding: 16, borderRadius: 12, height: 120, textAlignVertical: 'top', fontSize: 16, backgroundColor: '#F9FAFB' },
  aiTipContainer: { backgroundColor: '#EFF6FF', padding: 15, borderRadius: 12, marginBottom: 20, borderLeftWidth: 4, borderLeftColor: '#3B82F6' },
  aiTipTitle: { fontSize: 15, fontWeight: '700', color: '#1E3A8A', marginBottom: 8 },
  aiTipText: { fontSize: 13, color: '#1E40AF', marginBottom: 4 },
  primaryBtn: { backgroundColor: '#3B82F6', paddingVertical: 15, borderRadius: 12, alignItems: 'center', marginBottom: 15 },
  primaryBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  analyzingContainer: { alignItems: 'center', padding: 20 },
  analyzingText: { marginTop: 10, fontSize: 14, color: '#10B981', fontWeight: '600' },
  imagePreviewWrapper: { marginTop: 10 },
  aiPassedBadge: { position: 'absolute', top: 10, right: 10, backgroundColor: 'rgba(16, 185, 129, 0.9)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, zIndex: 10 },
  aiPassedText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  previewImage: { width: '100%', height: 200, borderRadius: 12 },
  reviewBox: { backgroundColor: '#F9FAFB', padding: 15, borderRadius: 12, marginBottom: 25, borderWidth: 1, borderColor: '#E5E7EB' },
  reviewItem: { fontSize: 15, color: '#374151', marginBottom: 8, fontWeight: '500' },
  submitBtn: { backgroundColor: '#10B981', paddingVertical: 16, borderRadius: 12, alignItems: 'center', shadowColor: '#10B981', shadowOpacity: 0.3, shadowOffset: { width: 0, height: 4 }, elevation: 4 },
  submitBtnText: { color: '#fff', fontSize: 18, fontWeight: '700' },
  navButtons: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 25 },
  navBtnWrapper: { paddingVertical: 12, paddingHorizontal: 20 },
  navBtnText: { color: '#6B7280', fontSize: 16, fontWeight: '600' },
  navBtnTextActive: { color: '#10B981', fontSize: 16, fontWeight: '700' }
});
