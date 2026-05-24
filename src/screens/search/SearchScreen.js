import { useState, useCallback } from 'react';
import {
  View, Text, TextInput, ScrollView,
  TouchableOpacity, Image, FlatList
} from 'react-native';
import ScreenWrapper, { useTabBarBottomPadding } from '../../components/layout/ScreenWrapper';
import { useTheme } from '../../store/ThemeContext';

// Mock data
const TRENDING  = ['Pizza', 'Ramen', 'Margherita', 'Burger', 'Sushi', 'Tacos'];
const POPULAR_DISHES = [
  { id: '1', name: 'Margherita DOC', restaurant: 'Sunfire Pizzeria',
    price: '$16.95', image: 'https://picsum.photos/seed/11/200/200' },
  { id: '2', name: 'Spicy Sopressata', restaurant: 'Sunfire Pizzeria',
    price: '$18.95', image: 'https://picsum.photos/seed/22/200/200' },
  { id: '3', name: 'Tonkotsu Ramen', restaurant: 'Maru Ramen',
    price: '$15.95', image: 'https://picsum.photos/seed/33/200/200' },
  { id: '4', name: 'Chicken Tacos', restaurant: 'Casa Verde',
    price: '$12.95', image: 'https://picsum.photos/seed/44/200/200' },
  { id: '5', name: 'Harvest Bowl', restaurant: 'Green Bowl',
    price: '$14.95', image: 'https://picsum.photos/seed/55/200/200' },
  { id: '6', name: 'Tiramisu', restaurant: 'Bella Italia',
    price: '$8.95',  image: 'https://picsum.photos/seed/66/200/200' },
];

// Search input component
function SearchBar({ value, onChangeText, onClear, colors }) {
  const [focused, setFocused] = useState(false);

  return (
    <View
      className="flex-row items-center rounded-2xl px-3 mx-4 mt-2 mb-4"
      style={{
        backgroundColor: colors.input,
        borderWidth: focused ? 1.5 : 0,
        borderColor: focused ? colors.primary : 'transparent',
      }}
    >
      <Text className="text-lg mr-2">🔍</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder="Restaurants, cuisines, dishes..."
        placeholderTextColor={colors.textMuted}
        className="flex-1 py-3 text-base"
        style={{ color: colors.text }}
        autoCorrect={false}
        autoCapitalize="none"
        returnKeyType="search"
      />
      {value.length > 0 && (
        <TouchableOpacity onPress={onClear} className="p-1">
          <Text style={{ color: colors.textMuted, fontSize: 18 }}>✕</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

// Dish card for the 2-column grid
function DishCard({ item, colors }) {
  return (
    <TouchableOpacity
      className="flex-1 rounded-2xl overflow-hidden mb-3"
      style={{
        backgroundColor: colors.card,
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 6,
      }}
    >
      <Image
        source={{ uri: item.image }}
        className="w-full h-28"
        resizeMode="cover"
      />
      <View className="p-2">
        <Text
          numberOfLines={1}
          className="text-sm font-semibold"
          style={{ color: colors.text }}
        >
          {item.name}
        </Text>
        <Text
          numberOfLines={1}
          className="text-xs mt-0.5"
          style={{ color: colors.textSecondary }}
        >
          {item.restaurant}
        </Text>
        <Text className="text-sm font-bold mt-1" style={{ color: colors.primary }}>
          {item.price}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

export default function SearchScreen() {
  const { colors } = useTheme();
  const [query, setQuery] = useState('');
  const bottomPadding = useTabBarBottomPadding();

  // Filter dishes based on search query
  const filtered = query.length > 0
    ? POPULAR_DISHES.filter(d =>
        d.name.toLowerCase().includes(query.toLowerCase()) ||
        d.restaurant.toLowerCase().includes(query.toLowerCase())
      )
    : POPULAR_DISHES;

  const handleTrendingPress = (term) => setQuery(term);
  const handleClear = () => setQuery('');

  return (
    <ScreenWrapper>
      {/* Header */}
      <View className="px-4 pt-4 pb-1">
        <Text className="text-2xl font-bold" style={{ color: colors.text }}>
          Search
        </Text>
      </View>

      {/* Search bar */}
      <SearchBar
        value={query}
        onChangeText={setQuery}
        onClear={handleClear}
        colors={colors}
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPadding }}>

        {/* Trending — only show when not searching */}
        {query.length === 0 && (
          <View className="px-4 mb-4">
            <Text
              className="text-sm font-semibold mb-3"
              style={{ color: colors.textSecondary }}
            >
              Trending searches
            </Text>
            <View className="flex-row flex-wrap" style={{ gap: 8 }}>
              {TRENDING.map(term => (
                <TouchableOpacity
                  key={term}
                  onPress={() => handleTrendingPress(term)}
                  className="px-4 py-2 rounded-full"
                  style={{ backgroundColor: colors.input }}
                >
                  <Text className="text-sm" style={{ color: colors.text }}>
                    {term}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Results label */}
        <View className="px-4 mb-3">
          <Text
            className="text-lg font-bold"
            style={{ color: colors.text }}
          >
            {query.length > 0
              ? `Results for "${query}"`
              : 'Popular dishes'
            }
          </Text>
        </View>

        {/* Empty search result */}
        {filtered.length === 0 && (
          <View className="items-center py-12">
            <Text className="text-4xl mb-3">🍽️</Text>
            <Text className="text-base font-semibold" style={{ color: colors.text }}>
              No results found
            </Text>
            <Text className="text-sm mt-1" style={{ color: colors.textSecondary }}>
              Try a different search term
            </Text>
          </View>
        )}

        {/* 2-column dish grid */}
        <View className="px-4">
          {Array.from({ length: Math.ceil(filtered.length / 2) }).map((_, rowIndex) => (
            <View key={rowIndex} className="flex-row" style={{ gap: 12 }}>
              {filtered.slice(rowIndex * 2, rowIndex * 2 + 2).map(item => (
                <DishCard key={item.id} item={item} colors={colors} />
              ))}
              {/* Fill empty slot if odd number */}
              {rowIndex * 2 + 1 >= filtered.length && (
                <View className="flex-1" />
              )}
            </View>
          ))}
        </View>

        <View className="h-6" />
      </ScrollView>
    </ScreenWrapper>
  );
}