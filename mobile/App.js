import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SecureStore from 'expo-secure-store';

import LoginScreen from './src/screens/LoginScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import ChatScreen from './src/screens/ChatScreen';
import HistoryScreen from './src/screens/HistoryScreen';
import SavedScreen from './src/screens/SavedScreen';
import AboutScreen from './src/screens/AboutScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    SecureStore.getItemAsync('token').then((token) => {
      if (token) setIsLoggedIn(true);
      setLoading(false);
    });
  }, []);

  if (loading) return null;

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerTitleAlign: 'center' }}>
          {!isLoggedIn ? (
            <Stack.Screen name="Login" options={{ headerShown: false }}>
              {(props) => <LoginScreen {...props} setAuth={setIsLoggedIn} />}
            </Stack.Screen>
          ) : (
            <>
              <Stack.Screen name="Dashboard" options={{ title: 'AI System', headerBackVisible: false }}>
                {(props) => <DashboardScreen {...props} setAuth={setIsLoggedIn} />}
              </Stack.Screen>
              <Stack.Screen name="Chat" component={ChatScreen} options={{ title: 'AI Chat', headerShown: false }} />
              <Stack.Screen name="History" component={HistoryScreen} options={{ title: 'Chat History' }} />
              <Stack.Screen name="Saved" component={SavedScreen} options={{ title: 'Saved Outputs' }} />
              <Stack.Screen name="About" component={AboutScreen} options={{ title: 'About System' }} />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}