import { View, Text } from 'react-native';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import { useTheme } from '../../store/ThemeContext';

export default function CheckoutScreen() {
  const { colors } = useTheme();
  return (
    <ScreenWrapper className="items-center justify-center">
      <Text className="text-2xl font-bold" style={{ color: colors.text }}>
        ✅ Checkout
      </Text>
      <Text className="text-sm mt-2" style={{ color: colors.textSecondary }}>
        Coming in Module 10
      </Text>
    </ScreenWrapper>
  );
}