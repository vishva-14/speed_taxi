import React, { useEffect, useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Alert, Platform
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';
import DateTimePicker from '@react-native-community/datetimepicker';

// Utility: Haversine distance function
const calculateDistance = (coord1, coord2) => {
  const toRad = (value) => (value * Math.PI) / 180;
  const R = 6371; // Earth radius in km

  const dLat = toRad(coord2.latitude - coord1.latitude);
  const dLon = toRad(coord2.longitude - coord1.longitude);

  const lat1 = toRad(coord1.latitude);
  const lat2 = toRad(coord2.latitude);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
};

export default function MapScreen({ navigation, route }) {
  const [currentLocation, setCurrentLocation] = useState(null);
  const [fromText, setFromText] = useState('');
  const [toText, setToText] = useState('');
  const [fromCoords, setFromCoords] = useState(null);
  const [toCoords, setToCoords] = useState(null);
  const [selectedTab, setSelectedTab] = useState('Local');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert("Permission denied", "Enable location to continue");
        return;
      }
      const location = await Location.getCurrentPositionAsync({});
      const region = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      };
      setCurrentLocation(region);
      setFromCoords({ latitude: region.latitude, longitude: region.longitude });
      setFromText('Current Location');
    })();
  }, []);

  useEffect(() => {
    if (route.params?.selectedPlace) {
      const { name, lat, lon, type } = route.params.selectedPlace;
      const coords = { latitude: lat, longitude: lon };
      if (type === 'from') {
        setFromText(name);
        setFromCoords(coords);
        setToText('');
        setToCoords(null);
      } else if (type === 'to') {
        setToText(name);
        setToCoords(coords);
      }
    }
  }, [route.params]);

  const handleBook = () => {
    if (!fromCoords || !toCoords) {
      Alert.alert("Missing Info", "Please select both From and To.");
      return;
    }

    const distance = calculateDistance(fromCoords, toCoords).toFixed(2); // distance in km
    navigation.navigate('TaxiSelectionScreen', {
      fromCoords,
      toCoords,
      fromText,
      toText,
      distance,
      dateTime: date.toLocaleString(),
    });
  };

  return (
    <View style={{ flex: 1 }}>
      {currentLocation && (
        <MapView style={{ flex: 1 }} initialRegion={currentLocation} showsUserLocation>
          {fromCoords && <Marker coordinate={fromCoords} title="From" />}
          {toCoords && <Marker coordinate={toCoords} title="To" pinColor="blue" />}
        </MapView>
      )}

      <View style={styles.panel}>
        <View style={styles.tabContainer}>
          {['Local', 'Rental', 'Outstation'].map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, selectedTab === tab && styles.tabSelected]}
              onPress={() => setSelectedTab(tab)}
            >
              <Text style={[styles.tabText, selectedTab === tab && styles.tabTextSelected]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {selectedTab === 'Local' && (
          <>
            <Text style={styles.label}>From:</Text>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('PlaceList', {
                  type: 'from',
                  latitude: currentLocation?.latitude,
                  longitude: currentLocation?.longitude,
                })
              }
              style={styles.input}
            >
              <Text>{fromText || 'Select pickup location'}</Text>
            </TouchableOpacity>

            <Text style={styles.label}>To:</Text>
            <TouchableOpacity
              onPress={() => {
                if (!fromCoords) {
                  Alert.alert('Please select From location first');
                  return;
                }
                navigation.navigate('PlaceList', {
                  type: 'to',
                  latitude: fromCoords.latitude,
                  longitude: fromCoords.longitude,
                });
              }}
              style={styles.input}
            >
              <Text>{toText || 'Select drop location'}</Text>
            </TouchableOpacity>

            <Text style={styles.label}>Date:</Text>
            <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.input}>
              <Text>{date.toDateString()}</Text>
            </TouchableOpacity>

            <Text style={styles.label}>Time:</Text>
            <TouchableOpacity onPress={() => setShowTimePicker(true)} style={styles.input}>
              <Text>{date.toLocaleTimeString()}</Text>
            </TouchableOpacity>

            {showDatePicker && (
              <DateTimePicker
                value={date}
                mode="date"
                display="default"
                onChange={(event, selectedDate) => {
                  setShowDatePicker(Platform.OS === 'ios');
                  if (selectedDate) setDate(new Date(selectedDate));
                }}
              />
            )}
            {showTimePicker && (
              <DateTimePicker
                value={date}
                mode="time"
                display="default"
                onChange={(event, selectedTime) => {
                  setShowTimePicker(Platform.OS === 'ios');
                  if (selectedTime) {
                    const updated = new Date(date);
                    updated.setHours(selectedTime.getHours());
                    updated.setMinutes(selectedTime.getMinutes());
                    setDate(updated);
                  }
                }}
              />
            )}

            <TouchableOpacity
              style={[styles.confirmButton, { backgroundColor: fromCoords && toCoords ? '#C4001D' : '#ccc' }]}
              onPress={handleBook}
              disabled={!fromCoords || !toCoords}
            >
              <Text style={styles.confirmText}>Book</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    position: 'absolute',
    bottom: 0,
    backgroundColor: '#fff',
    width: '100%',
    padding: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    elevation: 10,
  },
  tabContainer: {
    flexDirection: 'row',
    marginBottom: 10,
    justifyContent: 'space-around',
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    marginHorizontal: 4,
    backgroundColor: '#eee',
    borderRadius: 20,
    alignItems: 'center',
  },
  tabSelected: { backgroundColor: '#C4001D' },
  tabText: { color: '#333', fontWeight: '600' },
  tabTextSelected: { color: '#fff' },
  input: {
    backgroundColor: '#eee',
    padding: 10,
    borderRadius: 8,
    marginBottom: 6,
  },
  label: { fontWeight: 'bold', marginBottom: 5 },
  confirmButton: {
    marginTop: 10,
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  confirmText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
