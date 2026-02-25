import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Alert,
} from 'react-native';
import { DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function CustomDrawer({ navigation }) {
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    const fetchEmail = async () => {
      const email = await AsyncStorage.getItem('userEmail');
      if (email) setUserEmail(email);
    };
    fetchEmail();
  }, []);

  const handleLogout = async () => {
    Alert.alert('Logout', 'Do you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        onPress: async () => {
          await AsyncStorage.clear();
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <DrawerContentScrollView contentContainerStyle={styles.drawerContainer}>
        <View style={styles.header}>
          <Ionicons name="person-circle-outline" size={70} color="#C4001D" />
          <Text style={styles.username}>{userEmail || 'Welcome!'}</Text>
        </View>
        <View style={styles.drawerList}>
          <DrawerItem
            label="Home"
            onPress={() => navigation.navigate('MapScreen')}
            icon={({ color, size }) => <Ionicons name="home-outline" size={size} color={color} />}
          />
          <DrawerItem
            label="About"
            onPress={() => navigation.navigate('About')}
            icon={({ color, size }) => <Ionicons name="information-circle-outline" size={size} color={color} />}
          />
          <DrawerItem
            label="Booking History"
            onPress={() => navigation.navigate('Booking History')}
            icon={({ color, size }) => <Ionicons name="time-outline" size={size} color={color} />}
          />
          <DrawerItem
            label="Help & Support"
            onPress={() => navigation.navigate('Help & Support')}
            icon={({ color, size }) => <Ionicons name="help-circle-outline" size={size} color={color} />}
          />
          <DrawerItem
            label="Notifications"
            onPress={() => navigation.navigate('Notifications')}
            icon={({ color, size }) => <Ionicons name="notifications-outline" size={size} color={color} />}
          />
          <DrawerItem
            label="Payment Methods"
            onPress={() => navigation.navigate('Payment Methods')}
            icon={({ color, size }) => <Ionicons name="card-outline" size={size} color={color} />}
          />
        </View>
      </DrawerContentScrollView>

      <View style={styles.logoutSection}>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <MaterialIcons name="logout" size={22} color="#C4001D" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  drawerContainer: { paddingTop: 0 },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    alignItems: 'center',
  },
  username: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: 'bold',
  },
  drawerList: { flex: 1, paddingTop: 10 },
  logoutSection: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoutText: {
    marginLeft: 10,
    color: '#C4001D',
    fontWeight: 'bold',
    fontSize: 18,
  },
});
