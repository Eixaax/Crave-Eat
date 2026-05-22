import { View, Text, Image } from 'react-native';
import Card from '../../../components/ui/Card';

export default function RestaurantCard({ restaurant, onPress }) {
  const { name, cuisine, image, rating, time, delivery } = restaurant;

  return (
    <Card onPress={onPress}>
      <Image
        source={{ uri: image }}
        className="w-full h-40"
        resizeMode="cover"
      />
      <View className="p-3">
        <Text className="font-bold text-black text-base">{name}</Text>
        <Text className="text-sm text-gray-500 mt-0.5">{cuisine}</Text>

        {/* Info row */}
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
}