import { View, Text } from 'react-native';
import Button from './Button';

// Error state — shown when API call fails
export function ErrorState({ message, onRetry }) {
  return (
    <View className="flex-1 items-center justify-center px-8 py-12">
      <Text className="text-5xl mb-4">😕</Text>
      <Text className="text-lg font-bold text-black text-center">
        Something went wrong
      </Text>
      <Text className="text-sm text-gray-400 text-center mt-2 mb-6">
        {message || 'Unable to load data. Please try again.'}
      </Text>
      {onRetry && (
        <Button onPress={onRetry} variant="outline">
          Try again
        </Button>
      )}
    </View>
  );
}

// Empty state — shown when API returns empty array
export function EmptyState({ title, subtitle, emoji = '🍽️' }) {
  return (
    <View className="flex-1 items-center justify-center px-8 py-12">
      <Text className="text-5xl mb-4">{emoji}</Text>
      <Text className="text-lg font-bold text-black text-center">
        {title || 'Nothing here yet'}
      </Text>
      <Text className="text-sm text-gray-400 text-center mt-2">
        {subtitle || 'Check back soon!'}
      </Text>
    </View>
  );
}