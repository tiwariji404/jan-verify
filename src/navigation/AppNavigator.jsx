import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';
import * as Haptics from 'expo-haptics';

// Screens
import SplashScreen from '../screens/SplashScreen';
import AuthScreen from '../screens/AuthScreen';
import HomeScreen from '../screens/HomeScreen';
import ProjectsScreen from '../screens/ProjectsScreen';
import MapScreen from '../screens/MapScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ProjectDetailsScreen from '../screens/ProjectDetailsScreen';
import VerifyProjectScreen from '../screens/VerifyProjectScreen';
import ReportIssueScreen from '../screens/ReportIssueScreen';
import MyReportsScreen from '../screens/MyReportsScreen';
import ReportDetailsScreen from '../screens/ReportDetailsScreen';
import NotificationsScreen from '../screens/NotificationsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="ProjectDetails" component={ProjectDetailsScreen} options={{ title: 'Project Details' }} />
      <Stack.Screen name="VerifyProject" component={VerifyProjectScreen} options={{ title: 'Verify' }} />
      <Stack.Screen name="ReportIssue" component={ReportIssueScreen} options={{ title: 'Report Issue' }} />
    </Stack.Navigator>
  );
}

function ProjectsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Projects" component={ProjectsScreen} options={{ headerShown: false }} />
      <Stack.Screen name="ProjectDetails" component={ProjectDetailsScreen} options={{ title: 'Project Details' }} />
      <Stack.Screen name="VerifyProject" component={VerifyProjectScreen} options={{ title: 'Verify' }} />
    </Stack.Navigator>
  );
}

function ReportsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="MyReports" component={MyReportsScreen} options={{ title: 'My activity' }} />
      <Stack.Screen name="ReportDetails" component={ReportDetailsScreen} options={{ title: 'Details' }} />
    </Stack.Navigator>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="HomeTab" component={HomeStack} options={{ title: 'Home' }} />
      <Tab.Screen name="ProjectsTab" component={ProjectsStack} options={{ title: 'Projects' }} />
      <Tab.Screen name="MapTab" component={MapScreen} options={{ title: 'Map' }} />
      <Tab.Screen name="ReportsTab" component={ReportsStack} options={{ title: 'Reports' }} />
      <Tab.Screen name="ProfileTab" component={ProfileScreen} options={{ title: 'Profile' }} />
    </Tab.Navigator>
  );
}

function SyncIndicator() {
  const [pendingCount, setPendingCount] = useState(0);
  const [isSyncing, setIsSyncing] = useState(false);
  const [spinAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    const checkQueue = async () => {
      try {
        const offlineCache = await AsyncStorage.getItem('offlineVerifications');
        const verifications = offlineCache ? JSON.parse(offlineCache) : [];
        setPendingCount(verifications.length);
      } catch (e) {}
    };

    const interval = setInterval(checkQueue, 3000);
    checkQueue();
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      if (state.isConnected && pendingCount > 0) {
        setIsSyncing(true);
        Animated.loop(
          Animated.timing(spinAnim, { toValue: 1, duration: 1000, useNativeDriver: true })
        ).start();
        
        // Simulate syncing process
        setTimeout(async () => {
          await AsyncStorage.removeItem('offlineVerifications');
          setPendingCount(0);
          setIsSyncing(false);
          spinAnim.stopAnimation();
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }, 3000);
      }
    });

    return () => unsubscribe();
  }, [pendingCount]);

  if (pendingCount === 0 && !isSyncing) return null;

  const spin = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg']
  });

  return (
    <View style={styles.syncBadge}>
      <Animated.Text style={[styles.syncIcon, isSyncing && { transform: [{ rotate: spin }] }]}>
        {isSyncing ? '🔄' : '☁️'}
      </Animated.Text>
      <Text style={styles.syncText}>
        {isSyncing ? 'Syncing...' : `${pendingCount} offline`}
      </Text>
    </View>
  );
}

export default function AppNavigator() {
  return (
    <View style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Splash" component={SplashScreen} />
          <Stack.Screen name="Auth" component={AuthScreen} />
          <Stack.Screen name="MainTabs" component={MainTabs} />
          <Stack.Screen name="Notifications" component={NotificationsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
      <SyncIndicator />
    </View>
  );
}

const styles = StyleSheet.create({
  syncBadge: {
    position: 'absolute',
    top: 50,
    alignSelf: 'center',
    backgroundColor: 'rgba(31, 41, 55, 0.9)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
    zIndex: 999
  },
  syncIcon: { fontSize: 16, marginRight: 6 },
  syncText: { color: '#fff', fontSize: 12, fontWeight: '700' }
});
