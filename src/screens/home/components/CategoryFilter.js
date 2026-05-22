import { useState } from 'react';
import { ScrollView, TouchableOpacity, Text } from 'react-native';

const CATEGORIES = ['All', 'Italian', 'Japanese', 'Mexican', 'Mediterranean'];

export default function CategoryFilter({ onSelect }) {
  const [active, setActive] = useState('All');

  const handlePress = (cat) => {
    setActive(cat);
    onSelect?.(cat); // the ?. means "call only if onSelect exists"
  };

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className="px-4 mt-3"
      contentContainerStyle={{ gap: 8 }}
    >
      {CATEGORIES.map((cat) => (
        <TouchableOpacity
          key={cat}
          onPress={() => handlePress(cat)}
          className={`px-4 py-2 rounded-full border ${
            active === cat
              ? 'bg-primary border-primary'
              : 'bg-white border-gray-200'
          }`}
        >
          <Text className={`text-sm font-medium ${
            active === cat ? 'text-white' : 'text-gray-700'
          }`}>
            {cat}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}