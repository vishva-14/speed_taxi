import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function LoginScreen({ navigation, onLogin }) {
  const [number, setNumber] = useState('');

  const handleNext = () => {
    if (number.length === 10) {
      navigation.navigate('OtpVerification', { number });
    } else {
      alert('Enter valid 10-digit number');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login with Mobile</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter mobile number"
        keyboardType="numeric"
        value={number}
        onChangeText={setNumber}
        maxLength={10}
      />
      <TouchableOpacity style={styles.button} onPress={handleNext}>
        <Text style={styles.buttonText}>Send OTP</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 },
  button: {
    marginTop: 20,
    backgroundColor: '#C4001D',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});
