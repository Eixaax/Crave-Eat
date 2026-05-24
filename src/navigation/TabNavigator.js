import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../store/ThemeContext';
import { useCart } from '../store/CartContext';
import { PILL_HEIGHT, PILL_H_INSET, PILL_V_GAP } from '../components/layout/ScreenWrapper';

// ── Screen imports ────────────────────────────────────────────────────────────
import HomeScreen from '../screens/home/HomeScreen';
import SearchScreen from '../screens/search/SearchScreen';
import OrdersScreen from '../screens/orders/OrdersScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import CartScreen from '../screens/cart/CartScreen';
import { Home, Search, Package, ShoppingCart, User } from 'lucide-react-native';

const Tab = createBottomTabNavigator();

const TAB_DEFS = [
  { name: 'Search', component: SearchScreen, Icon: Search },
  { name: 'Orders', component: OrdersScreen, Icon: Package },
  { name: 'Home', component: HomeScreen, Icon: Home },
  { name: 'Cart', component: CartScreen, Icon: ShoppingCart },
  { name: 'Profile', component: ProfileScreen, Icon: User },
];

// ── Tab button ────────────────────────────────────────────────────────────────
function PillTab({ Icon, focused, onPress, colors, badge }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={1}
      style={styles.tabButton}
    >
      {/* Active background blob */}
      {focused && (
        <View
          style={[
            styles.activeBlob,
            { backgroundColor: colors.primary },
          ]}
        />
      )}

      {/* Icon */}
      <Icon
        size={22}
        color={focused ? '#fff' : colors.textMuted}
        strokeWidth={focused ? 2.5 : 1.8}
      />

      {/* Badge */}
      {badge > 0 && (
        <View
          style={[
            styles.badge,
            {
              backgroundColor: focused ? '#fff' : colors.primary,
              borderColor: focused ? colors.primary : colors.tabBar,
            },
          ]}
        >
          <Text
            style={[
              styles.badgeText,
              { color: focused ? colors.primary : '#fff' },
            ]}
          >
            {badge > 99 ? '99+' : badge}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

// ── Floating pill bar ─────────────────────────────────────────────────────────
function FloatingPillBar({ state, navigation }) {
  const { colors } = useTheme();
  const { itemCount } = useCart();
  const insets = useSafeAreaInsets();

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.wrapper,
        {
          paddingBottom: insets.bottom + PILL_V_GAP,
          paddingHorizontal: PILL_H_INSET,
        },
      ]}
    >
      <View
        style={[
          styles.pill,
          {
            backgroundColor: colors.tabBar,
            borderColor: colors.border,
          },
        ]}
      >
        {state.routes.map((route, index) => {
          const def = TAB_DEFS.find(d => d.name === route.name);
          const focused = state.index === index;
          const badge = route.name === 'Cart' ? itemCount : 0;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!focused && !event.defaultPrevented) {
              navigation.navigate({ name: route.name, merge: true });
            }
          };

          return (
            <PillTab
              key={route.key}
              Icon={def.Icon}
              focused={focused}
              onPress={onPress}
              colors={colors}
              badge={badge}
            />
          );
        })}
      </View>
    </View>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  pill: {
    height: PILL_HEIGHT,
    borderRadius: PILL_HEIGHT / 4,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 0.5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14,
    shadowRadius: 20,
    elevation: 18,
    overflow: 'visible',
  },
  tabButton: {
    flex: 1,
    height: PILL_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeBlob: {
    position: 'absolute',
    width: 48,
    height: 38,
    borderRadius: 14,
  },
  badge: {
    position: 'absolute',
    top: 10,
    right: '15%',
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
    borderWidth: 1.5,
  },
  badgeText: {
    fontSize: 9,
    fontWeight: '700',
    lineHeight: 12,
  },
});

// ── Navigator ─────────────────────────────────────────────────────────────────
export default function TabNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      tabBar={(props) => <FloatingPillBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      {TAB_DEFS.map(tab => (
        <Tab.Screen
          key={tab.name}
          name={tab.name}
          component={tab.component}
        />
      ))}
    </Tab.Navigator>
  );
}