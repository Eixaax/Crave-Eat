import { memo } from 'react';
import { View, Text, Image } from 'react-native';
import Card from '../../../components/ui/Card';

const FeaturedCard = memo(function FeaturedCard({ item, onPress }) {
  const { name, image, rating, time } = item;

  return (
    <Card onPress={onPress} className="w-48">
      <Image
        source={{ uri: image }}
        className="w-full h-28"
        resizeMode="cover"
      />
      <View className="p-2">
        <Text
          className="font-semibold text-black text-sm"
          numberOfLines={1}
        >
          {name}
        </Text>
        <Text className="text-xs text-gray-500 mt-0.5">
          ⭐ {rating} · {time} min
        </Text>
      </View>
    </Card>
  );
});

export default FeaturedCard;