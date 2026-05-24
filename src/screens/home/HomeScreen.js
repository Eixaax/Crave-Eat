import { View, Text, ScrollView, FlatList,
         RefreshControl, TouchableOpacity } from 'react-native';
import ScreenWrapper, { useTabBarBottomPadding } from '@components/layout/ScreenWrapper';
import CategoryFilter  from './components/CategoryFilter';
import RestaurantCard  from './components/RestaurantCard';
import FeaturedCard    from './components/FeaturedCard';
import { RestaurantCardSkeleton,
         FeaturedCardSkeleton } from '@components/ui/Skeleton';
import { ErrorState, EmptyState } from '@components/ui/StateViews';
import useHomeScreen   from '@hooks/useHomeScreen';
import { useCallback } from 'react';
import { useTheme } from '@store/ThemeContext';
import { useAddress } from '@store/AddressContext';
import { useNavigation } from '@react-navigation/native';

function SectionHeader({ title, colors }) {
  return (
    <View className="flex-row items-center justify-between px-4 mt-5 mb-2">
      <Text className="text-lg font-bold" style={{ color: colors.text }}>{title}</Text>
      <Text className="text-sm font-medium" style={{ color: colors.primary }}>See all</Text>
    </View>
  );
}

export default function HomeScreen() {
  const { colors } = useTheme();
  const { selectedAddress } = useAddress();
  const navigation = useNavigation();

  // All logic lives in the hook
  const {
    featured, loadingFeatured,
    restaurants, loadingRestaurants,
    errorRestaurants, refetch,
    handleCategorySelect,
  } = useHomeScreen();

  const bottomPadding = useTabBarBottomPadding();

  const renderRestaurant = useCallback(({ item }) => (
    <View className="px-4 mb-3">
      <RestaurantCard restaurant={item} />
    </View>
  ), []);

  return (
    <ScreenWrapper>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: bottomPadding }}
        refreshControl={
          <RefreshControl
            refreshing={loadingRestaurants}
            onRefresh={refetch}
            tintColor="#E8442A"
          />
        }
      >
        <TouchableOpacity
          onPress={() => navigation.navigate('AddressList')}
          className="px-4 pt-2 pb-1"
          activeOpacity={0.7}
        >
          <Text className="text-xs" style={{ color: colors.textSecondary }}>Delivering to</Text>
          <View className="flex-row items-center mt-0.5">
            <Text className="text-base font-bold mr-1" style={{ color: colors.text }}>
              {selectedAddress ? `${selectedAddress.address.split(',')[0]} (${selectedAddress.label})` : 'Set Address'}
            </Text>
            <Text style={{ fontSize: 14 }}>📍</Text>
          </View>
        </TouchableOpacity>

        <View className="px-4 pt-2">
          <Text className="text-3xl font-bold" style={{ color: colors.text }}>Hungry?</Text>
          <Text className="text-base mt-1" style={{ color: colors.textSecondary }}>
            Pick a kitchen and dig in.
          </Text>
        </View>

        <CategoryFilter onSelect={handleCategorySelect} />

        <SectionHeader title="Featured this week" colors={colors} />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="px-4"
          contentContainerStyle={{ gap: 12 }}
        >
          {loadingFeatured
            ? Array(3).fill(0).map((_, i) => <FeaturedCardSkeleton key={i} />)
            : featured?.map(item => (
                <FeaturedCard key={item.id} item={item} />
              ))
          }
        </ScrollView>

        <SectionHeader title="All restaurants" colors={colors} />

        {errorRestaurants && (
          <ErrorState message={errorRestaurants} onRetry={refetch} />
        )}

        {loadingRestaurants && !errorRestaurants && (
          <View className="px-4" style={{ gap: 12 }}>
            {Array(4).fill(0).map((_, i) => (
              <RestaurantCardSkeleton key={i} />
            ))}
          </View>
        )}

        {!loadingRestaurants && !errorRestaurants
          && restaurants.length === 0 && (
          <EmptyState
            title="No restaurants found"
            subtitle="Try a different category"
          />
        )}

        {!loadingRestaurants && !errorRestaurants
          && restaurants.length > 0 && (
          <FlatList
            data={restaurants}
            keyExtractor={item => item.id}
            renderItem={renderRestaurant}
            scrollEnabled={false}
            removeClippedSubviews
            maxToRenderPerBatch={8}
            windowSize={5}
            initialNumToRender={5}
          />
        )}

      </ScrollView>
    </ScreenWrapper>
  );
}