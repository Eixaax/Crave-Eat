import { memo } from 'react';
import { View, Text, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Card from '../../../components/ui/Card';

// memo() — only re-renders if restaurant prop changes
const RestaurantCard = memo(function RestaurantCard({ restaurant }) {
  const navigation = useNavigation();
  const { name, cuisine, image, rating, time, delivery, isPopular } = restaurant;

  return (
    <Card onPress={() => navigation.navigate('DishDetail', { restaurant })}>
      <View className="relative">
        <Image
          source={{ uri: image }}
          className="w-full h-40"
          resizeMode="cover"
        />
        {isPopular && (
          <View className="absolute top-2 right-2 bg-primary px-2 py-0.5 rounded-full">
            <Text className="text-white text-xs font-bold">Popular</Text>
          </View>
        )}
      </View>
      <View className="p-3">
        <Text className="font-bold text-black text-base">{name}</Text>
        <Text className="text-sm text-gray-500 mt-0.5">{cuisine}</Text>
        <View className="flex-row items-center mt-2" style={{ gap: 6 }}>
          <Text className="text-xs text-gray-600">⭐ {rating}</Text>
          <Text className="text-xs text-gray-300">|</Text>
          <Text className="text-xs text-gray-600">🕐 {time} min</Text>
          <Text className="text-xs text-gray-300">|</Text>
          <Text className="text-xs text-primary font-medium">{delivery}</Text>
        </View>
      </View>
    </Card>
  );
});

export default RestaurantCard;