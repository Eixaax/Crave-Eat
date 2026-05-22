import { View } from 'react-native';

/**
 * Card component — base container with shadow
 *
 * Props:
 *  - children
 *  - className — extra classes to extend the card
 *  - onPress — if provided, wraps in TouchableOpacity (see below)
 */
import { TouchableOpacity } from 'react-native';

export default function Card({ children, className = '', onPress }) {
  const baseClass = `bg-white rounded-2xl overflow-hidden ${className}`;
  const shadowStyle = { elevation: 3, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 8, shadowOffset: { width: 0, height: 2 } };

  if (onPress) {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.9}
        className={baseClass}
        style={shadowStyle}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View className={baseClass} style={shadowStyle}>
      {children}
    </View>
  );
}