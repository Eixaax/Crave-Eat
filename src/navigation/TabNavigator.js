import { View, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useTheme } from '../store/ThemeContext';
import { useCart } from '../store/CartContext';
import HomeScreen    from '../screens/home/HomeScreen';
import SearchScreen  from '../screens/search/SearchScreen';
import OrdersScreen  from '../screens/orders/OrdersScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import CartScreen from '../screens/cart/CartScreen';

const Tab = createBottomTabNavigator();

function TabIcon({ emoji, label, focused, colors, badge }) {
  return (
    <View className="items-center justify-center pt-1">
      <View className="relative">
        <Text style={{ fontSize: focused ? 24 : 20 }}>{emoji}</Text>
        {badge > 0 && (
          <View
            className="absolute -top-1 -right-2 bg-red-500 rounded-full items-center justify-center"
            style={{ width: 18, height: 18 }}
          >
            <Text className="text-white text-xs font-bold">{badge}</Text>
          </View>
        )}
      </View>
      <Text
        className="text-xs mt-0.5"
        style={{
          color: focused ? colors.primary : colors.textMuted,
          fontWeight: focused ? '600' : '400',
        }}
      >
        {label}
      </Text>
    </View>
  );
}

export default function TabNavigator() {
  const { colors } = useTheme();
  const { itemCount } = useCart();      // ← get cart count

  const tabs = [
    { name: 'Home',    component: HomeScreen,    emoji: '🏠', badge: 0 },
    { name: 'Search',  component: SearchScreen,  emoji: '🔍', badge: 0 },
    { name: 'Orders',  component: OrdersScreen,  emoji: '📦', badge: 0 },
    { name: 'Cart',    component: CartScreen,    emoji: '🛒', badge: itemCount },
    { name: 'Profile', component: ProfileScreen, emoji: '👤', badge: 0 },
  ];
  
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: colors.tabBar,
          borderTopWidth: 0.5,
          borderTopColor: colors.border,
          height: 60,
          paddingBottom: 8,
        },
      }}
    >
      {tabs.map(tab => (
        <Tab.Screen
          key={tab.name}
          name={tab.name}
          component={tab.component}
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon
                emoji={tab.emoji}
                label={tab.name}
                focused={focused}
                colors={colors}
                badge={tab.badge}
              />
            ),
          }}
        />
      ))}
    </Tab.Navigator>
  );
}