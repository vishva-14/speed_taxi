import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function HelpSupport() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>How can we help you today?</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 16, fontWeight: '500' },
});
