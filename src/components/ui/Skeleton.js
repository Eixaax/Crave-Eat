import { useEffect, useRef } from 'react';
import { Animated, View } from 'react-native';

// Single animated skeleton block
export function SkeletonBlock({ className = '', style }) {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, []);

  return (
    <Animated.View
      style={[{ opacity }, style]}
      className={`bg-gray-200 rounded-lg ${className}`}
    />
  );
}

// Restaurant card skeleton
export function RestaurantCardSkeleton() {
  return (
    <View className="bg-white rounded-2xl overflow-hidden mb-3"
      style={{ elevation: 2 }}>
      <SkeletonBlock className="w-full rounded-none" style={{ height: 160 }} />
      <View className="p-3" style={{ gap: 8 }}>
        <SkeletonBlock className="w-3/4 h-4" />
        <SkeletonBlock className="w-1/2 h-3" />
        <SkeletonBlock className="w-2/3 h-3" />
      </View>
    </View>
  );
}

// Featured card skeleton
export function FeaturedCardSkeleton() {
  return (
    <View className="bg-white rounded-2xl overflow-hidden w-48"
      style={{ elevation: 2 }}>
      <SkeletonBlock className="w-full rounded-none" style={{ height: 112 }} />
      <View className="p-2" style={{ gap: 6 }}>
        <SkeletonBlock className="w-3/4 h-3" />
        <SkeletonBlock className="w-1/2 h-3" />
      </View>
    </View>
  );
}