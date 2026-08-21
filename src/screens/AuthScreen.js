import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';

export default function AuthScreen({ navigation }) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');

  const sendOtp = () => {
    if (phoneNumber.length < 10) return Alert.alert('Invalid number');
    // Mock sending OTP
    setOtpSent(true);
  };

  const verifyOtp = () => {
    if (otp.length < 4) return Alert.alert('Invalid OTP');
    // Mock successful verification
    navigation.replace('MainTabs');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Login to JAN-VERIFY</Text>
      
      {!otpSent ? (
        <View style={styles.form}>
          <Text style={styles.label}>Mobile Number</Text>
          <TextInput 
            style={styles.input}
            keyboardType="phone-pad"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            placeholder="Enter 10-digit number"
            maxLength={10}
          />
          <TouchableOpacity style={styles.button} onPress={sendOtp}>
            <Text style={styles.buttonText}>Send OTP</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.form}>
          <Text style={styles.label}>Enter OTP</Text>
          <TextInput 
            style={styles.input}
            keyboardType="number-pad"
            value={otp}
            onChangeText={setOtp}
            placeholder="Enter 4-digit OTP (e.g. 1234)"
            maxLength={4}
          />
          <TouchableOpacity style={styles.button} onPress={verifyOtp}>
            <Text style={styles.buttonText}>Verify & Login</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, padding: 20, justifyContent: 'center', backgroundColor: '#f9f9f9'
  },
  header: {
    fontSize: 24, fontWeight: 'bold', color: '#2e7d32', marginBottom: 40, textAlign: 'center'
  },
  form: {
    backgroundColor: '#fff', padding: 20, borderRadius: 10, elevation: 2
  },
  label: {
    fontSize: 14, marginBottom: 8, color: '#333'
  },
  input: {
    borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, fontSize: 16, marginBottom: 20
  },
  button: {
    backgroundColor: '#4caf50', padding: 15, borderRadius: 8, alignItems: 'center'
  },
  buttonText: {
    color: '#fff', fontSize: 16, fontWeight: 'bold'
  }
});
