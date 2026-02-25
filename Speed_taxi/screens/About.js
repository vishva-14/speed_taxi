import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function About() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Speed Taxi</Text>
      <Text style={styles.text}>Version 2.9.0</Text>
      <Text style={styles.text}>© 2025 Speed Taxi Solutions Pvt. Ltd.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  text: { fontSize: 14, color: '#555' },
});
