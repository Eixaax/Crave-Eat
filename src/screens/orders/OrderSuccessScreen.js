import { useEffect, useRef } from 'react';
import { View, Text, Animated, InteractionManager } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Button from '../../components/ui/Button';
import { useTheme } from '../../store/ThemeContext';

export default function OrderSuccessScreen() {
  const { colors } = useTheme();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  // Entrance animations
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    const interactionPromise = InteractionManager.runAfterInteractions(() => {
      Animated.sequence([
        // 1. Pop in the checkmark
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 60,
          friction: 6,
          useNativeDriver: true,
        }),
        // 2. Fade in the text
        Animated.parallel([
          Animated.timing(opacityAnim, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.spring(slideAnim, {
            toValue: 0,
            useNativeDriver: true,
          }),
        ]),
      ]).start();
    });

    return () => interactionPromise.cancel();
  }, [scaleAnim, opacityAnim, slideAnim]);

  return (
    <View
      className="flex-1 items-center justify-center px-8"
      style={{
        backgroundColor: colors.background,
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
        paddingLeft: insets.left,
        paddingRight: insets.right,
      }}
    >
      {/* Animated checkmark */}
      <Animated.View
        className="w-28 h-28 rounded-full items-center justify-center mb-6"
        style={{
          backgroundColor: '#1D9E75' + '20',
          transform: [{ scale: scaleAnim }],
        }}
      >
        <View
          className="w-20 h-20 rounded-full items-center justify-center"
          style={{ backgroundColor: '#1D9E75' }}
        >
          <Text style={{ fontSize: 36 }}>✓</Text>
        </View>
      </Animated.View>

      {/* Animated text */}
      <Animated.View
        className="items-center"
        style={{
          opacity: opacityAnim,
          transform: [{ translateY: slideAnim }],
        }}
      >
        <Text className="text-3xl font-bold text-center mb-2"
          style={{ color: colors.text }}>
          Order placed!
        </Text>
        <Text className="text-base text-center mb-1"
          style={{ color: colors.textSecondary }}>
          Your food is being prepared 🍕
        </Text>
        <Text className="text-sm text-center mb-8"
          style={{ color: colors.textMuted }}>
          Estimated delivery: 25–35 min
        </Text>

        {/* ETA card */}
        <View
          className="flex-row items-center px-6 py-4 rounded-2xl mb-8 w-full"
          style={{ backgroundColor: colors.card }}
        >
          <View className="flex-1 items-center">
            <Text className="text-2xl font-bold"
              style={{ color: colors.primary }}>
              25–35
            </Text>
            <Text className="text-xs mt-0.5"
              style={{ color: colors.textSecondary }}>
              minutes
            </Text>
          </View>
          <View style={{
            width: 0.5,
            height: 40,
            backgroundColor: colors.border
          }} />
          <View className="flex-1 items-center">
            <Text className="text-2xl font-bold"
              style={{ color: colors.text }}>
              #103
            </Text>
            <Text className="text-xs mt-0.5"
              style={{ color: colors.textSecondary }}>
              order number
            </Text>
          </View>
        </View>

        <Button
          onPress={() => navigation.reset({
            index: 0,
            routes: [{ name: 'MainTabs' }],
          })}
          variant="primary"
          size="lg"
          fullWidth
        >
          Track order
        </Button>

        <Button
          onPress={() => navigation.reset({
            index: 0,
            routes: [{ name: 'MainTabs' }],
          })}
          variant="ghost"
          size="md"
        >
          Back to home
        </Button>
      </Animated.View>
    </View>
  );
}