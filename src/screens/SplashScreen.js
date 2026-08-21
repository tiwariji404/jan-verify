import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { initAppLanguage } from '../i18n';

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const init = async () => {
      await initAppLanguage();
      setTimeout(() => {
        // Mock checking auth state
        navigation.replace('Auth');
      }, 1500);
    };
    init();
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>JAN-VERIFY</Text>
      <Text style={styles.subtitle}>Citizen-grounded verification</Text>
      <ActivityIndicator size="large" color="#4caf50" style={{marginTop: 20}} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center'
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2e7d32'
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 10
  }
});
