// screens/BookingHistory.js
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function BookingHistory() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    (async () => {
      const data = await AsyncStorage.getItem('bookingHistory');
      setBookings(data ? JSON.parse(data) : []);
    })();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Booking History</Text>
      <FlatList
        data={bookings}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.bold}>{item.taxi.type} - ₹{item.taxi.cost}</Text>
            <Text>{item.from} → {item.to}</Text>
            <Text>{item.dateTime}</Text>
            <Text>Distance: {item.distance} km</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No bookings found.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  card: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    marginBottom: 12,
    borderRadius: 8,
  },
  bold: { fontWeight: '600' },
  empty: { textAlign: 'center', marginTop: 20, color: '#666' },
});
