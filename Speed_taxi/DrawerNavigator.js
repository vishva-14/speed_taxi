import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import MapScreen from './MapScreen';
import About from './screens/About';
import BookingHistory from './screens/BookingHistory';
import HelpSupport from './screens/HelpSupport';
import Notifications from './screens/Notifications';
import PaymentMethods from './screens/PaymentMethods';
import CustomDrawer from './components/CustomDrawer';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawer {...props} />}
      screenOptions={{ headerShown: true }}
    >
      <Drawer.Screen name="MapScreen" component={MapScreen} options={{ title: 'Home' }} />
      <Drawer.Screen name="About" component={About} />
      <Drawer.Screen name="Booking History" component={BookingHistory} />
      <Drawer.Screen name="Help & Support" component={HelpSupport} />
      <Drawer.Screen name="Notifications" component={Notifications} />
      <Drawer.Screen name="Payment Methods" component={PaymentMethods} />
    </Drawer.Navigator>
  );
}
