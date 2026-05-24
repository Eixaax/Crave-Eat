import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabNavigator       from './TabNavigator';
import DishDetailScreen  from '../screens/dish/DishDetailScreen';
import CheckoutScreen    from '../screens/checkout/CheckoutScreen';
import OrderSuccessScreen from '../screens/orders/OrderSuccessScreen';
import AddressListScreen  from '../screens/address/AddressListScreen';
import AddressMapScreen   from '../screens/address/AddressMapScreen';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      
      <Stack.Screen name="MainTabs"   component={TabNavigator} />
      <Stack.Screen name="DishDetail" component={DishDetailScreen} />
      <Stack.Screen
        name="OrderSuccess"
        component={OrderSuccessScreen}
        options={{ gestureEnabled: false }} // prevent swipe back
      />
      <Stack.Screen name="Checkout" component={CheckoutScreen} />
      <Stack.Screen name="AddressList" component={AddressListScreen} />
      <Stack.Screen name="AddressMap" component={AddressMapScreen} />
    </Stack.Navigator>
  );
}