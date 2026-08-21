import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity } from 'react-native';
import i18n, { changeLanguage } from '../i18n';

export default function ProfileScreen({ navigation }) {
  const [lang, setLang] = useState(i18n.locale);
  
  const toggleLanguage = async () => {
    const newLang = lang === 'en' ? 'hi' : 'en';
    await changeLanguage(newLang);
    setLang(newLang);
    // Restart or re-render trigger would go here ideally.
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{i18n.t('profile.title')}</Text>
      
      <View style={styles.section}>
        <Text style={styles.label}>{i18n.t('profile.language')} (EN / HI)</Text>
        <Switch value={lang === 'hi'} onValueChange={toggleLanguage} />
      </View>
      
      <TouchableOpacity style={styles.button} onPress={() => navigation.replace('Auth')}>
        <Text style={styles.buttonText}>{i18n.t('profile.logout')}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f9f9f9' },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 30, color: '#2e7d32' },
  section: { flexDirection: 'row', justifyContent: 'space-between', padding: 15, backgroundColor: '#fff', borderRadius: 8, marginBottom: 15, elevation: 1 },
  label: { fontSize: 16 },
  button: { marginTop: 'auto', padding: 15, backgroundColor: '#d32f2f', borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' }
});
