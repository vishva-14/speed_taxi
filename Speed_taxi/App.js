import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';

import LoginScreen from './LoginScreen';
import OtpVerificationScreen from './OtpVerificationScreen';
import ProfileScreen from './ProfileScreen';
import PayNowScreen from './PayNowScreen';
import MapTrack from './MapTrack';
import DrawerNavigator from './DrawerNavigator'; // Contains MapScreen inside it
import PlaceListScreen from './PlaceListScreen';
import TaxiSelectionScreen from './TaxiSelectionScreen';


const Stack = createNativeStackNavigator();

export default function App() {
  const [initialRoute, setInitialRoute] = useState(null);

  useEffect(() => {
    const checkLogin = async () => {
      const email = await AsyncStorage.getItem('userEmail');
      setInitialRoute(email ? 'Drawer' : 'Login');
    };
    checkLogin();
  }, []);

  if (initialRoute === null) return null;

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName={initialRoute}>
        {/* Auth flow */}
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="OtpVerification" component={OtpVerificationScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />

        {/* Main Drawer (includes MapScreen and others) */}
        <Stack.Screen name="Drawer" component={DrawerNavigator} />

        {/* Outside stack screens */}
        <Stack.Screen name="MapTrack" component={MapTrack} />
        <Stack.Screen name="PlaceList" component={PlaceListScreen} />
        <Stack.Screen name="TaxiSelectionScreen" component={TaxiSelectionScreen} />
        <Stack.Screen name="PayNow" component={PayNowScreen} />
        
      </Stack.Navigator>
    </NavigationContainer>
  );
}
