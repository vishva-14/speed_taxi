// screens/PayNowScreen.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function PayNowScreen({ route, navigation }) {
  const { from, to, distance, dateTime, taxi } = route.params;

  const confirm = async (method) => {
    Alert.alert(`${method}`, `Redirecting to ${method}...`, [
      {
        text: 'OK',
        onPress: async () => {
          const booking = { from, to, distance, dateTime, taxi, paidWith: method };
          const prev = await AsyncStorage.getItem('bookingHistory');
          const list = prev ? JSON.parse(prev) : [];
          list.push(booking);
          await AsyncStorage.setItem('bookingHistory', JSON.stringify(list));
          navigation.navigate('MapTrack', { booking });
        }
      }
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Booking Summary</Text>
      <View style={styles.card}>
        {[
          ['From', from],
          ['To', to],
          ['Distance', `${distance} km`],
          ['Vehicle', `${taxi.icon} ${taxi.type} (${taxi.seats} seats)`],
          ['Total Fare', `₹${taxi.cost}`],
        ].map(([label,val])=>(
          <React.Fragment key={label}>
            <Text style={styles.label}>{label}:</Text>
            <Text style={styles.value}>{val}</Text>
          </React.Fragment>
        ))}
      </View>
      <View style={styles.btnRow}>
        <TouchableOpacity style={styles.payBtn} onPress={()=>confirm('Paytm')}>
          <Text style={styles.payText}>Paytm</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.payBtn} onPress={()=>confirm('GPay')}>
          <Text style={styles.payText}>GPay</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles=StyleSheet.create({
  container:{flex:1,padding:20,backgroundColor:'#fff'},
  title:{fontSize:22,fontWeight:'bold',marginBottom:20,textAlign:'center',color:'#C4001D'},
  card:{backgroundColor:'#f9f9f9',padding:20,borderRadius:12,elevation:4,marginBottom:20},
  label:{fontWeight:'600',marginTop:10,color:'#555'},
  value:{fontSize:16,marginTop:2,color:'#222'},
  btnRow:{flexDirection:'row',justifyContent:'space-around'},
  payBtn:{backgroundColor:'#C4001D',padding:14,borderRadius:8,width:'45%',alignItems:'center'},
  payText:{color:'#fff',fontSize:16,fontWeight:'bold'}
});
