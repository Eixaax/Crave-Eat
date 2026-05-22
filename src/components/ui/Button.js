import { Pressable, Text, ActivityIndicator, View } from 'react-native';
import { Animated } from 'react-native';
import { useRef } from 'react';

export default function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  onPress,
  onLongPress,
  children,
  fullWidth = false,
  icon,           // optional icon component on the left
}) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.96,
      useNativeDriver: true,
      speed: 50,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 20,
    }).start();
  };

  const variantStyles = {
    primary: 'bg-primary',
    outline: 'bg-transparent border-2 border-primary',
    ghost:   'bg-transparent',
    danger:  'bg-red-500',
  };

  const sizeStyles = {
    sm: 'px-4 py-2',
    md: 'px-6 py-3.5',
    lg: 'px-8 py-4',
  };

  const textVariantStyles = {
    primary: 'text-white',
    outline: 'text-primary',
    ghost:   'text-primary',
    danger:  'text-white',
  };

  const textSizeStyles = {
    sm:  'text-sm',
    md:  'text-base',
    lg:  'text-lg',
  };

  const isDisabled = disabled || loading;

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }], alignSelf: fullWidth ? 'stretch' : 'auto' }}>
      <Pressable
        onPress={onPress}
        onLongPress={onLongPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={isDisabled}
        className={`
          flex-row items-center justify-center rounded-full
          ${variantStyles[variant]}
          ${sizeStyles[size]}
          ${isDisabled ? 'opacity-50' : 'opacity-100'}
        `}
      >
        {loading && (
          <ActivityIndicator
            size="small"
            color={variant === 'primary' || variant === 'danger' ? '#fff' : '#E8442A'}
            style={{ marginRight: 8 }}
          />
        )}
        {icon && !loading && (
          <View style={{ marginRight: 8 }}>{icon}</View>
        )}
        <Text className={`font-semibold ${textVariantStyles[variant]} ${textSizeStyles[size]}`}>
          {children}
        </Text>
      </Pressable>
    </Animated.View>
  );
}