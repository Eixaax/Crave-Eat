import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import ScreenWrapper, { useTabBarBottomPadding } from '../../components/layout/ScreenWrapper';
import { useTheme } from '../../store/ThemeContext';

const ACTIVE_ORDERS = [
  {
    id: 'o1',
    restaurant: 'Casa Verde Tacos',
    address: '742 Valencia St, San Francisco',
    items: 3,
    total: '$35.99',
    status: 'Preparing',
    statusColor: '#E8442A',
    eta: '33 min ETA',
    image: 'https://picsum.photos/seed/taco/80/80',
    orderNum: '#002',
  },
  {
    id: 'o2',
    restaurant: 'Maru Ramen',
    address: '742 Valencia St, San Francisco',
    items: 2,
    total: '$42.34',
    status: 'On the way',
    statusColor: '#1D9E75',
    eta: '12 min ETA',
    image: 'https://picsum.photos/seed/ramen/80/80',
    orderNum: '#001',
  },
];

const PAST_ORDERS = [
  {
    id: 'p1',
    restaurant: 'Sunfire Pizzeria',
    items: 2,
    total: '$29.90',
    status: 'Delivered',
    date: 'Yesterday',
    image: 'https://picsum.photos/seed/pizza/80/80',
    orderNum: '#099',
  },
  {
    id: 'p2',
    restaurant: 'Green Bowl',
    items: 1,
    total: '$14.95',
    status: 'Delivered',
    date: '3 days ago',
    image: 'https://picsum.photos/seed/bowl/80/80',
    orderNum: '#098',
  },
];

function StatusBadge({ status, color }) {
  return (
    <View
      className="px-2 py-0.5 rounded-full"
      style={{ backgroundColor: color + '20' }}
    >
      <Text className="text-xs font-semibold" style={{ color }}>
        {status}
      </Text>
    </View>
  );
}

function ActiveOrderCard({ order, colors }) {
  return (
    <View
      className="rounded-2xl p-4 mb-3"
      style={{
        backgroundColor: colors.card,
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 8,
      }}
    >
      {/* Top row */}
      <View className="flex-row items-center justify-between mb-3">
        <View className="flex-row items-center" style={{ gap: 8 }}>
          <StatusBadge status={order.status} color={order.statusColor} />
        </View>
        <Text className="text-xs" style={{ color: colors.textMuted }}>
          {order.orderNum}
        </Text>
      </View>

      {/* Restaurant info */}
      <View className="flex-row items-center" style={{ gap: 12 }}>
        <Image
          source={{ uri: order.image }}
          className="w-14 h-14 rounded-xl"
          resizeMode="cover"
        />
        <View className="flex-1">
          <Text className="font-bold text-base" style={{ color: colors.text }}>
            {order.restaurant}
          </Text>
          <Text className="text-xs mt-0.5" style={{ color: colors.textSecondary }}>
            {order.address}
          </Text>
          <Text className="text-xs mt-1" style={{ color: colors.textSecondary }}>
            {order.items} items · {order.total}
          </Text>
        </View>
      </View>

      {/* ETA bar */}
      <View
        className="flex-row items-center justify-between mt-3 pt-3"
        style={{ borderTopWidth: 0.5, borderTopColor: colors.border }}
      >
        <Text className="text-sm" style={{ color: colors.textSecondary }}>
          Estimated delivery
        </Text>
        <Text className="text-sm font-semibold" style={{ color: colors.primary }}>
          {order.eta}
        </Text>
      </View>
    </View>
  );
}

function PastOrderCard({ order, colors }) {
  return (
    <View
      className="flex-row items-center rounded-2xl p-3 mb-3"
      style={{ backgroundColor: colors.card, elevation: 1 }}
    >
      <Image
        source={{ uri: order.image }}
        className="w-12 h-12 rounded-xl"
        resizeMode="cover"
      />
      <View className="flex-1 mx-3">
        <Text className="font-semibold text-sm" style={{ color: colors.text }}>
          {order.restaurant}
        </Text>
        <Text className="text-xs mt-0.5" style={{ color: colors.textSecondary }}>
          {order.items} items · {order.total}
        </Text>
        <Text className="text-xs mt-0.5" style={{ color: colors.textMuted }}>
          {order.date}
        </Text>
      </View>
      <TouchableOpacity
        className="px-3 py-1.5 rounded-full border"
        style={{ borderColor: colors.primary }}
      >
        <Text className="text-xs font-semibold" style={{ color: colors.primary }}>
          Reorder
        </Text>
      </TouchableOpacity>
    </View>
  );
}

export default function OrdersScreen() {
  const { colors } = useTheme();
  const [activeTab, setActiveTab] = useState('active');
  const bottomPadding = useTabBarBottomPadding();

  return (
    <ScreenWrapper>
      {/* Header */}
      <View className="px-4 pt-4 pb-2">
        <Text className="text-2xl font-bold" style={{ color: colors.text }}>
          Your orders
        </Text>
        <Text className="text-sm mt-1" style={{ color: colors.textSecondary }}>
          4 total · 2 active
        </Text>
      </View>

      {/* Tab toggle */}
      <View
        className="flex-row mx-4 mb-4 rounded-full p-1"
        style={{ backgroundColor: colors.input }}
      >
        {['active', 'past'].map(tab => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            className="flex-1 py-2 rounded-full items-center"
            style={{
              backgroundColor: activeTab === tab ? colors.primary : 'transparent',
            }}
          >
            <Text
              className="text-sm font-semibold capitalize"
              style={{
                color: activeTab === tab ? '#fff' : colors.textSecondary,
              }}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: bottomPadding }}
      >
        {activeTab === 'active'
          ? ACTIVE_ORDERS.map(o => (
              <ActiveOrderCard key={o.id} order={o} colors={colors} />
            ))
          : PAST_ORDERS.map(o => (
              <PastOrderCard key={o.id} order={o} colors={colors} />
            ))
        }
      </ScrollView>
    </ScreenWrapper>
  );
}