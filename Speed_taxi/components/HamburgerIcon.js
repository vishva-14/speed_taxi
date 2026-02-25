import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HamburgerIcon({ navigation }) {
  return (
    <TouchableOpacity
      style={styles.menuButton}
      onPress={() => navigation.openDrawer()}
    >
      <Ionicons name="menu" size={28} color="#fff" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  menuButton: {
    marginLeft: 16,
    padding: 8,
  },
});
