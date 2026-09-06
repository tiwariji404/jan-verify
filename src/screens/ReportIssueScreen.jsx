import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, Alert, Image, TouchableOpacity, Animated } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import * as Haptics from 'expo-haptics';

export default function ReportIssueScreen({ navigation }) {
  const [issueType, setIssueType] = useState('Work incomplete');
  const [description, setDescription] = useState('');
  const [evidenceUrl, setEvidenceUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  
  // Voice Mock state
  const [isRecording, setIsRecording] = useState(false);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const issueTypes = [
    'Work incomplete', 'Poor quality', 'Wrong location', 
    'Damaged infrastructure', 'Safety concern', 'Other'
  ];

  const handleMicPress = () => {
    if (isRecording) {
      // Stop recording
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      setIsRecording(false);
      pulseAnim.stopAnimation();
      
      // Simulate voice transcribing to text
      const existing = description ? description + ' ' : '';
      setDescription(existing + "(Dictated: The road here is severely broken and has dangerous potholes.)");
    } else {
      // Start recording
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setIsRecording(true);
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, { toValue: 1.3, duration: 500, useNativeDriver: true }),
          Animated.timing(pulseAnim, { toValue: 1, duration: 500, useNativeDriver: true })
        ])
      ).start();
    }
  };

  const pickImage = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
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
    
    setTimeout(() => {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        Alert.alert("Submitted", "Your report has been successfully lodged.");
        navigation.navigate('MainTabs');
        setLoading(false);
    }, 1500);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.headerTitle}>Report an Issue</Text>
      
      <Text style={styles.label}>1. Select Issue Category</Text>
      <View style={styles.buttonGroup}>
        {issueTypes.map(type => {
          const isSelected = issueType === type;
          return (
            <TouchableOpacity 
              key={type} 
              style={[styles.chip, isSelected && styles.chipSelected]}
              onPress={() => {
                Haptics.selectionAsync();
                setIssueType(type);
              }}
            >
              <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>{type}</Text>
            </TouchableOpacity>
          )
        })}
      </View>

      <Text style={styles.label}>2. Description (Type or Use Voice)</Text>
      
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          multiline
          value={description}
          onChangeText={setDescription}
          placeholder="Describe the issue in detail..."
          placeholderTextColor="#9CA3AF"
        />
        
        <View style={styles.micContainer}>
          {isRecording && <Text style={styles.recordingText}>Listening...</Text>}
          <TouchableOpacity onPress={handleMicPress} activeOpacity={0.7} style={styles.micBtnWrapper}>
            <Animated.View style={[styles.micBtnBg, isRecording && { transform: [{ scale: pulseAnim }], backgroundColor: '#FEE2E2' }]} />
            <View style={styles.micBtn}>
               <Text style={styles.micEmoji}>{isRecording ? '🛑' : '🎤'}</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.label}>3. Photo Evidence</Text>
      <TouchableOpacity style={styles.imageUploadBtn} onPress={pickImage}>
         <Text style={styles.imageUploadBtnText}>+ Select Photo</Text>
      </TouchableOpacity>
      
      {evidenceUrl && (
        <View style={styles.imagePreviewContainer}>
          <Image source={{uri: evidenceUrl}} style={styles.previewImage} />
          <TouchableOpacity style={styles.removeImageBtn} onPress={() => setEvidenceUrl(null)}>
            <Text style={styles.removeImageText}>✕</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.submitContainer}>
        <TouchableOpacity style={[styles.submitBtn, loading && styles.submitBtnDisabled]} onPress={submitReport} disabled={loading}>
           <Text style={styles.submitBtnText}>{loading ? "Submitting..." : "Submit Report ✓"}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: '#F8F9FA' },
  headerTitle: { fontSize: 26, fontWeight: '800', color: '#111827', marginBottom: 25 },
  label: { fontSize: 16, fontWeight: '700', color: '#374151', marginTop: 15, marginBottom: 15 },
  buttonGroup: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: { backgroundColor: '#fff', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 20, borderWidth: 1, borderColor: '#E5E7EB', marginBottom: 10 },
  chipSelected: { backgroundColor: '#DBEAFE', borderColor: '#3B82F6' },
  chipText: { fontSize: 14, color: '#4B5563', fontWeight: '500' },
  chipTextSelected: { color: '#1D4ED8', fontWeight: '700' },
  inputContainer: { backgroundColor: '#fff', borderRadius: 16, borderWidth: 1, borderColor: '#E5E7EB', overflow: 'hidden' },
  input: { padding: 16, height: 120, textAlignVertical: 'top', fontSize: 16, color: '#111827' },
  micContainer: { flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', padding: 12, backgroundColor: '#F9FAFB', borderTopWidth: 1, borderTopColor: '#E5E7EB' },
  recordingText: { color: '#EF4444', fontWeight: '600', marginRight: 15 },
  micBtnWrapper: { width: 44, height: 44, justifyContent: 'center', alignItems: 'center' },
  micBtnBg: { position: 'absolute', width: 44, height: 44, borderRadius: 22, backgroundColor: '#E5E7EB' },
  micBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.1, elevation: 2 },
  micEmoji: { fontSize: 18 },
  imageUploadBtn: { backgroundColor: '#fff', borderStyle: 'dashed', borderWidth: 2, borderColor: '#D1D5DB', paddingVertical: 20, borderRadius: 16, alignItems: 'center' },
  imageUploadBtnText: { color: '#6B7280', fontSize: 16, fontWeight: '600' },
  imagePreviewContainer: { marginTop: 15, position: 'relative' },
  previewImage: { width: '100%', height: 220, borderRadius: 16 },
  removeImageBtn: { position: 'absolute', top: 10, right: 10, backgroundColor: 'rgba(0,0,0,0.6)', width: 30, height: 30, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
  removeImageText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  submitContainer: { marginTop: 40, marginBottom: 20 },
  submitBtn: { backgroundColor: '#EF4444', paddingVertical: 18, borderRadius: 16, alignItems: 'center', shadowColor: '#EF4444', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5 },
  submitBtnDisabled: { opacity: 0.7 },
  submitBtnText: { color: '#fff', fontSize: 18, fontWeight: '800' }
});
