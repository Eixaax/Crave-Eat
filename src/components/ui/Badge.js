import { View, Text } from 'react-native';

/**
 * Badge component — small pill labels
 *
 * Props:
 *  - variant: 'default' | 'success' | 'warning' | 'error'
 *  - children: label text
 */
export default function Badge({ variant = 'default', children }) {

  const variantStyles = {
    default: { container: 'bg-gray-100',  text: 'text-gray-700' },
    success: { container: 'bg-green-100', text: 'text-green-700' },
    warning: { container: 'bg-orange-100',text: 'text-orange-700' },
    error:   { container: 'bg-red-100',   text: 'text-red-700' },
    primary: { container: 'bg-primary',   text: 'text-white' },
  };

  const style = variantStyles[variant] || variantStyles.default;

  return (
    <View className={`px-2 py-0.5 rounded-full ${style.container}`}>
      <Text className={`text-xs font-medium ${style.text}`}>
        {children}
      </Text>
    </View>
  );
}