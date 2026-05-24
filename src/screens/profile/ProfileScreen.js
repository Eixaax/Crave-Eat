import { View, Text, ScrollView, TouchableOpacity, Image, Switch } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import ScreenWrapper, { useTabBarBottomPadding } from '../../components/layout/ScreenWrapper';
import { useTheme } from '../../store/ThemeContext';

const MENU_ITEMS = [
  { id: 'addresses',  icon: '📍', label: 'Addresses',           sub: 'Saved delivery locations' },
  { id: 'payment',   icon: '💳', label: 'Payment methods',      sub: 'Cards and wallets' },
  { id: 'notifs',    icon: '🔔', label: 'Notifications',        sub: 'Updates and offers' },
  { id: 'favorites', icon: '❤️', label: 'Favourite restaurants', sub: 'Quick reorder' },
  { id: 'promo',     icon: '🎁', label: 'Promo codes',          sub: 'Redeem and manage' },
  { id: 'settings',  icon: '⚙️', label: 'Settings',             sub: 'Preferences and account' },
];

function StatCard({ value, label, colors }) {
  return (
    <View className="flex-1 items-center py-3">
      <Text className="text-xl font-bold" style={{ color: colors.text }}>
        {value}
      </Text>
      <Text className="text-xs mt-0.5" style={{ color: colors.textSecondary }}>
        {label}
      </Text>
    </View>
  );
}

function MenuItem({ item, colors, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="flex-row items-center py-3.5"
      style={{ borderBottomWidth: 0.5, borderBottomColor: colors.border }}
      activeOpacity={0.7}
    >
      <View
        className="w-9 h-9 rounded-xl items-center justify-center mr-3"
        style={{ backgroundColor: colors.input }}
      >
        <Text style={{ fontSize: 18 }}>{item.icon}</Text>
      </View>
      <View className="flex-1">
        <Text className="text-sm font-semibold" style={{ color: colors.text }}>
          {item.label}
        </Text>
        <Text className="text-xs mt-0.5" style={{ color: colors.textSecondary }}>
          {item.sub}
        </Text>
      </View>
      <Text style={{ color: colors.textMuted, fontSize: 18 }}>›</Text>
    </TouchableOpacity>
  );
}

export default function ProfileScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
  const bottomPadding = useTabBarBottomPadding();
  const navigation = useNavigation();

  return (
    <ScreenWrapper>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: bottomPadding }}
      >
        {/* Avatar + name */}
        <View className="items-center pt-6 pb-4">
          <View
            className="w-20 h-20 rounded-full items-center justify-center mb-3"
            style={{ backgroundColor: colors.primary }}
          >
            <Text className="text-3xl text-white font-bold">DU</Text>
          </View>
          <Text className="text-xl font-bold" style={{ color: colors.text }}>
            Demo User
          </Text>
          <Text className="text-sm mt-1" style={{ color: colors.textSecondary }}>
            demo@user.com
          </Text>
          <TouchableOpacity
            className="mt-3 px-5 py-1.5 rounded-full border"
            style={{ borderColor: colors.border }}
          >
            <Text className="text-sm font-medium" style={{ color: colors.text }}>
              Edit profile
            </Text>
          </TouchableOpacity>
        </View>

        {/* Stats row */}
        <View
          className="flex-row mx-4 rounded-2xl mb-4"
          style={{
            backgroundColor: colors.card,
            elevation: 2,
            shadowColor: '#000',
            shadowOpacity: 0.05,
            shadowRadius: 6,
          }}
        >
          <StatCard value="4" label="placed" colors={colors} />
          <View style={{ width: 0.5, backgroundColor: colors.border, marginVertical: 12 }} />
          <StatCard value="$154" label="spent" colors={colors} />
          <View style={{ width: 0.5, backgroundColor: colors.border, marginVertical: 12 }} />
          <StatCard value="12" label="favourites" colors={colors} />
        </View>

        {/* Menu items */}
        <View
          className="mx-4 px-2 rounded-2xl"
          style={{ backgroundColor: colors.card }}
        >
          {MENU_ITEMS.map(item => (
            <MenuItem
              key={item.id}
              item={item}
              colors={colors}
              onPress={() => {
                if (item.id === 'addresses') {
                  navigation.navigate('AddressList');
                }
              }}
            />
          ))}

          {/* Dark mode toggle — right inside the menu */}
          <View
            className="flex-row items-center py-3.5"
          >
            <View
              className="w-9 h-9 rounded-xl items-center justify-center mr-3"
              style={{ backgroundColor: colors.input }}
            >
              <Text style={{ fontSize: 18 }}>{isDark ? '🌙' : '☀️'}</Text>
            </View>
            <View className="flex-1">
              <Text className="text-sm font-semibold" style={{ color: colors.text }}>
                Dark mode
              </Text>
              <Text className="text-xs mt-0.5" style={{ color: colors.textSecondary }}>
                {isDark ? 'Currently dark' : 'Currently light'}
              </Text>
            </View>
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#fff"
            />
          </View>
        </View>

        {/* Sign out */}
        <TouchableOpacity
          className="mx-4 mt-4 py-3.5 rounded-2xl items-center"
          style={{ backgroundColor: colors.card }}
        >
          <Text className="text-sm font-semibold text-red-500">
            Sign out
          </Text>
        </TouchableOpacity>

      </ScrollView>
    </ScreenWrapper>
  );
}