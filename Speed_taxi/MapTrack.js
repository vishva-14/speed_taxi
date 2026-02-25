// screens/MapTrackScreen.js
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';

export default function MapTrack({ route, navigation }) {
  const { booking } = route.params;
  const [driverLoc, setDriverLoc] = useState(booking.fromCoords);

  useEffect(() => {
    const id = setInterval(() => {
      setDriverLoc(loc => ({
        latitude: loc.latitude + 0.0005,
        longitude: loc.longitude + 0.0005,
      }));
    }, 2000);
    return () => clearInterval(id);
  }, []);

  return (
    <View style={{ flex:1 }}>
      <MapView style={{flex:1}} initialRegion={{
        latitude: booking.fromCoords.latitude,
        longitude: booking.fromCoords.longitude,
        latitudeDelta: 0.05, longitudeDelta: 0.05
      }}>
        <Marker coordinate={booking.fromCoords} title="Pickup" />
        <Marker coordinate={booking.toCoords} title="Dropoff" />
        <Marker coordinate={driverLoc} title="Driver" pinColor="green">
          <Ionicons name="car" size={30} color="green"/>
        </Marker>
      </MapView>
    </View>
  );
}
