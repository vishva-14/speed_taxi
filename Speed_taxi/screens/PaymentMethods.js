import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function PaymentMethods() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Add or manage your payment methods here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 16, fontWeight: '500' },
});
