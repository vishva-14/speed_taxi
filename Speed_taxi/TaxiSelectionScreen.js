// screens/TaxiSelectionScreen.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Alert } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

const taxiOptions = [
  { id: '1', type: 'Bike', rate: 10, icon: '🏍️', seats: 1 },
  { id: '2', type: 'Auto', rate: 12, icon: '🛺', seats: 3 },
  { id: '3', type: 'Sedan', rate: 15, icon: '🚗', seats: 5 },
  { id: '4', type: 'SUV', rate: 20, icon: '🚙', seats: 7 },
  { id: '5', type: 'MiniBus', rate: 40, icon: '🚌', seats: 30 },
];

export default function TaxiSelectionScreen({ route, navigation }) {
  const { fromCoords, toCoords, fromText, toText, dateTime } = route.params;
  const [selectedTaxi, setSelectedTaxi] = useState(null);

  // Haversine:
  const hav = (a, b) => {
    const r = Math.PI/180, R = 6371;
    const dLat = (b.latitude - a.latitude)*r;
    const dLon = (b.longitude - a.longitude)*r;
    const lat1 = a.latitude*r, lat2 = b.latitude*r;
    const c = 2*Math.atan2(
      Math.sqrt(Math.sin(dLat/2)**2 + Math.cos(lat1)*Math.cos(lat2)*Math.sin(dLon/2)**2),
      Math.sqrt(1 - (Math.sin(dLat/2)**2 + Math.cos(lat1)*Math.cos(lat2)*Math.sin(dLon/2)**2))
    );
    return (R*c).toFixed(2);
  };
  const distance = hav(fromCoords, toCoords);

  const handlePay = () => {
    if (!selectedTaxi) return Alert.alert('Select taxi first');
    navigation.navigate('PayNow', {
      from: fromText, to: toText, distance, dateTime, taxi: { ...selectedTaxi, cost: (distance*selectedTaxi.rate).toFixed(0) }
    });
  };

  return (
    <View style={{flex:1}}>
      <MapView style={{flex:1}} initialRegion={{
        latitude: fromCoords.latitude, longitude: fromCoords.longitude,
        latitudeDelta:0.05, longitudeDelta:0.05
      }}>
        <Marker coordinate={fromCoords} title="From"/>
        <Marker coordinate={toCoords} title="To" pinColor="blue"/>
      </MapView>
      <View style={styles.panel}>
        <Text style={styles.label}>Distance: {distance} km</Text>
        <Text style={styles.label}>Select Taxi:</Text>
        <FlatList horizontal data={taxiOptions} keyExtractor={i=>i.id}
          renderItem={({item}) => {
            const cost = (distance * item.rate).toFixed(0);
            const sel = selectedTaxi?.id===item.id;
            return (
              <TouchableOpacity
                style={[styles.taxiCard, sel && styles.taxiSelected]}
                onPress={()=>setSelectedTaxi({...item})}
              >
                <Text style={{fontSize:24}}>{item.icon}</Text>
                <Text>{item.type}</Text>
                <Text>{item.seats} seats</Text>
                <Text>₹{cost}</Text>
              </TouchableOpacity>
            );
          }} />
        <TouchableOpacity
          style={[styles.payButton, { backgroundColor: selectedTaxi ? '#C4001D' : '#ccc' }]}
          onPress={handlePay}
          disabled={!selectedTaxi}
        >
          <Text style={styles.payText}>Confirm & Pay</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles=StyleSheet.create({
  panel:{position:'absolute', bottom:0,width:'100%',padding:16,backgroundColor:'#fff',borderTopLeftRadius:16,borderTopRightRadius:16,elevation:10},
  label:{fontWeight:'bold',marginBottom:8},
  taxiCard:{backgroundColor:'#fff',padding:12,borderWidth:1,borderColor:'#ddd',borderRadius:8,marginRight:10,alignItems:'center'},
  taxiSelected:{backgroundColor:'#FFECEC',borderColor:'#C4001D'},
  payButton:{marginTop:12,padding:14,borderRadius:8,alignItems:'center'},
  payText:{color:'#fff',fontWeight:'bold'}
});
