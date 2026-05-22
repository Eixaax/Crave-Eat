import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabNavigator       from './TabNavigator';
import DishDetailScreen  from '../screens/dish/DishDetailScreen';
import CheckoutScreen    from '../screens/checkout/CheckoutScreen';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs"   component={TabNavigator} />
      <Stack.Screen name="DishDetail" component={DishDetailScreen}
        options={{
          headerShown: true,
          headerTitle: '',
          headerBackTitle: 'Back',
          headerTintColor: '#E8442A',
          headerTransparent: true,
        }}
      />
      <Stack.Screen name="Checkout" component={CheckoutScreen} />
    </Stack.Navigator>
  );
}