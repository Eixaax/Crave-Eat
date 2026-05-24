import "./global.css";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "react-native";
import { ThemeProvider }  from "./src/store/ThemeContext";
import { AddressProvider } from "./src/store/AddressContext";
import { CartProvider }   from "./src/store/CartContext";
import { ToastProvider }  from "./src/store/ToastContext";
import RootNavigator from "./src/navigation/RootNavigator";

export default function App() {
  return (
    <SafeAreaProvider>
      {/* Translucent so the app window extends BEHIND the status bar.
          insets.top now equals the real status bar height, and
          ScreenWrapper uses that to push content below it correctly. */}
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
      <ThemeProvider>
        <AddressProvider>
          <CartProvider>
            <ToastProvider>
              <NavigationContainer>
                <RootNavigator />
              </NavigationContainer>
            </ToastProvider>
          </CartProvider>
        </AddressProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}