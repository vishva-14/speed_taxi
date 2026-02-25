// PlaceListScreen.js
import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, ActivityIndicator, Alert, TextInput
} from 'react-native';

export default function PlaceListScreen({ route, navigation }) {
  const { type, latitude, longitude } = route.params;
  const [places, setPlaces] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (latitude == null || longitude == null) {
      Alert.alert('Missing Reference', 'Select pickup location first.');
      navigation.goBack();
      return;
    }
    fetchPlaces();
  }, []);

  const fetchPlaces = async () => {
    try {
      const query = `
        [out:json][timeout:25];
        (
          node["place"~"town|village|hamlet|suburb|locality"](around:100000,${latitude},${longitude});
          node["amenity"="bus_station"](around:100000,${latitude},${longitude});
          node["tourism"="attraction"](around:100000,${latitude},${longitude});
          node["shop"="mall"](around:100000,${latitude},${longitude});
        );
        out body center;
      `;
      const res = await fetch('https://overpass-api.de/api/interpreter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `data=${encodeURIComponent(query)}`
      });

      const data = await res.json();

      const list = data.elements
        .filter(el => el.tags?.name)
        .map(el => ({
          name: el.tags.name,
          lat: el.lat || el.center?.lat,
          lon: el.lon || el.center?.lon,
        }))
        .filter(el => el.lat && el.lon)
        .sort((a, b) => a.name.localeCompare(b.name));

      setPlaces(list);
      setFiltered(list);
    } catch (error) {
      console.error('Overpass API Error:', error);
      Alert.alert('Error', 'Unable to load nearby places.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (text) => {
    setSearch(text);
    const lower = text.toLowerCase();
    setFiltered(
      places.filter(p => p.name.toLowerCase().includes(lower))
    );
  };

  const handleSelect = (place) => {
    navigation.navigate('Drawer', {
      screen: 'MapScreen',
      params: {
        selectedPlace: {
          name: place.name,
          lat: place.lat,
          lon: place.lon,
          type,
        },
      },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        Select {type === 'from' ? 'Pickup' : 'Drop'} Location (within 100 km)
      </Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Search places..."
        value={search}
        onChangeText={handleSearch}
      />

      {loading ? (
        <ActivityIndicator size="large" color="#C4001D" style={styles.loading} />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item, idx) => `${item.name}-${idx}`}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.item} onPress={() => handleSelect(item)}>
              <Text style={styles.itemText}>{item.name}</Text>
            </TouchableOpacity>
          )}
          ListEmptyComponent={<Text style={styles.noResult}>No places found</Text>}
          keyboardShouldPersistTaps="handled"
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 40, paddingHorizontal: 16 },
  header: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  searchInput: { backgroundColor: '#eee', padding: 10, borderRadius: 8, marginBottom: 10 },
  item: { paddingVertical: 12, borderBottomColor: '#eee', borderBottomWidth: 1 },
  itemText: { fontSize: 16 },
  noResult: { padding: 16, textAlign: 'center', color: '#999' },
  loading: { marginTop: 20 },
});
