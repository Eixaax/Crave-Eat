import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../store/ThemeContext';

export default function ScreenWrapper({ children, className = '' }) {
  const { colors } = useTheme();

  return (
    <SafeAreaView
      className={`flex-1 ${className}`}
      style={{ backgroundColor: colors.background }}
    >
      {children}
    </SafeAreaView>
  );
}