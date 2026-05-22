import { View, Text, ScrollView, FlatList, RefreshControl } from 'react-native';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import CategoryFilter from './components/CategoryFilter';
import RestaurantCard from './components/RestaurantCard';
import FeaturedCard from './components/FeaturedCard';
import { RestaurantCardSkeleton, FeaturedCardSkeleton } from '../../components/ui/Skeleton';
import { ErrorState, EmptyState } from '../../components/ui/StateViews';
import { getRestaurants, getFeatured } from '../../services';
import useFetch from '../../hooks/useFetch';

function SectionHeader({ title }) {
  return (
    <View className="flex-row items-center justify-between px-4 mt-5 mb-2">
      <Text className="text-lg font-bold text-black">{title}</Text>
      <Text className="text-sm text-primary font-medium">See all</Text>
    </View>
  );
}

export default function HomeScreen() {
  const {
    data: restaurants,
    loading: loadingRestaurants,
    error: errorRestaurants,
    refetch: refetchRestaurants,
  } = useFetch(getRestaurants);

  const {
    data: featured,
    loading: loadingFeatured,
  } = useFetch(getFeatured);

  // Pull-to-refresh
  const handleRefresh = () => {
    refetchRestaurants();
  };

  return (
    <ScreenWrapper>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
        refreshControl={
          <RefreshControl
            refreshing={loadingRestaurants}
            onRefresh={handleRefresh}
            tintColor="#E8442A"
          />
        }
      >
        {/* Header */}
        <View className="px-4 pt-2 pb-1">
          <Text className="text-sm text-gray-500">Delivering to</Text>
          <Text className="text-base font-bold text-black">
            742 Valencia St 📍
          </Text>
        </View>

        {/* Greeting */}
        <View className="px-4 pt-2">
          <Text className="text-3xl font-bold text-black">Hungry?</Text>
          <Text className="text-base text-gray-400 mt-1">
            Pick a kitchen and dig in.
          </Text>
        </View>

        {/* Categories */}
        <CategoryFilter onSelect={(cat) => console.log(cat)} />

        {/* Featured */}
        <SectionHeader title="Featured this week" />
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

        {/* All Restaurants */}
        <SectionHeader title="All restaurants" />

        {/* Error state */}
        {errorRestaurants && (
          <ErrorState
            message={errorRestaurants}
            onRetry={refetchRestaurants}
          />
        )}

        {/* Loading skeletons */}
        {loadingRestaurants && !errorRestaurants && (
          <View className="px-4" style={{ gap: 12 }}>
            {Array(4).fill(0).map((_, i) => (
              <RestaurantCardSkeleton key={i} />
            ))}
          </View>
        )}

        {/* Data loaded — empty state */}
        {!loadingRestaurants && !errorRestaurants && restaurants?.length === 0 && (
          <EmptyState
            title="No restaurants available"
            subtitle="Try a different area or check back later"
          />
        )}

        {/* Data loaded — restaurant list */}
        {!loadingRestaurants && !errorRestaurants && restaurants?.length > 0 && (
          <View className="px-4" style={{ gap: 12 }}>
            {restaurants.map(item => (
              <RestaurantCard key={item.id} restaurant={item} />
            ))}
          </View>
        )}

      </ScrollView>
    </ScreenWrapper>
  );
}