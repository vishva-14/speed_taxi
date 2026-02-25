import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function OtpVerificationScreen({ navigation, route }) {
  const handleVerify = () => {
    navigation.navigate('Profile', { number: route.params.number });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>OTP Sent to {route.params.number}</Text>
      <TouchableOpacity style={styles.button} onPress={handleVerify}>
        <Text style={styles.buttonText}>Verify & Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 18 },
  button: {
    marginTop: 20,
    backgroundColor: '#C4001D',
    padding: 14,
    borderRadius: 8,
  },
  buttonText: { color: '#fff' },
});
