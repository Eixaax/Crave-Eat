import { View, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../store/ThemeContext';

export const PILL_HEIGHT = 62;
export const PILL_H_INSET = 20;
export const PILL_V_GAP = 10;
export const TAB_BAR_HEIGHT = PILL_HEIGHT + PILL_V_GAP;

// Total bottom clearance a scrollable screen needs so content isn't hidden
// behind the docked tab bar:
//   tab bar height  +  safe-area inset  +  16px extra breathing room
export function useTabBarBottomPadding() {
  const insets = useSafeAreaInsets();
  return TAB_BAR_HEIGHT + insets.bottom + 16;
}

export default function ScreenWrapper({
  children,
  className = '',
  edges,
  // Allow callers to opt out of specific inset sides
  noTop = false,
  noBottom = false,
}) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  // Determine which edges to apply — default is top + left + right
  const resolvedEdges = edges ?? ['top', 'left', 'right'];
  const applyTop    = !noTop    && resolvedEdges.includes('top');
  const applyBottom = !noBottom && resolvedEdges.includes('bottom');
  const applyLeft   = resolvedEdges.includes('left');
  const applyRight  = resolvedEdges.includes('right');

  // Extra top padding above the safe area to breathe below
  // status bar / notification icons on Android
  const extraTopPadding = Platform.OS === 'android' ? 8 : 4;

  return (
    <View
      className={`flex-1 ${className}`}
      style={{
        backgroundColor: colors.background,
        paddingTop:    applyTop    ? insets.top + extraTopPadding : 0,
        paddingBottom: applyBottom ? insets.bottom : 0,
        paddingLeft:   applyLeft   ? insets.left   : 0,
        paddingRight:  applyRight  ? insets.right  : 0,
      }}
    >
      {children}
    </View>
  );
}