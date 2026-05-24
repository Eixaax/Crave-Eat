import { View, Text, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ScreenWrapper, { useTabBarBottomPadding } from '../../components/layout/ScreenWrapper';
import Button from '../../components/ui/Button';
import { useCart } from '../../store/CartContext';
import { useTheme } from '../../store/ThemeContext';
import { useAddress } from '../../store/AddressContext';
import { TAB_BAR_HEIGHT } from '../../navigation/TabNavigator';

const formatPrice = (cents) => `$${(cents / 100).toFixed(2)}`;

// Single cart item row
function CartItem({ item, colors, onIncrease, onDecrease, onRemove }) {
  const { dish, size, addons, quantity, unitPrice } = item;

  return (
    <View
      className="flex-row items-center p-3 rounded-2xl mb-3"
      style={{ backgroundColor: colors.card, elevation: 1 }}
    >
      {/* Dish image */}
      <Image
        source={{ uri: `https://picsum.photos/seed/${dish.id}/80/80` }}
        className="w-16 h-16 rounded-xl"
        resizeMode="cover"
      />

      {/* Info */}
      <View className="flex-1 mx-3">
        <Text
          className="font-bold text-sm"
          style={{ color: colors.text }}
          numberOfLines={1}
        >
          {dish.name}
        </Text>

        {/* Size + addons */}
        <Text className="text-xs mt-0.5" style={{ color: colors.textSecondary }}>
          {size.charAt(0).toUpperCase() + size.slice(1)}
          {addons.length > 0 ? ` · +${addons.length} add-on${addons.length > 1 ? 's' : ''}` : ''}
        </Text>

        <Text
          className="text-sm font-semibold mt-1"
          style={{ color: colors.primary }}
        >
          {formatPrice(unitPrice * quantity)}
        </Text>
      </View>

      {/* Quantity control */}
      <View
        className="flex-row items-center rounded-full"
        style={{ backgroundColor: colors.input, gap: 0 }}
      >
        <TouchableOpacity
          onPress={onDecrease}
          className="w-8 h-8 items-center justify-center"
        >
          <Text
            className="font-bold text-base"
            style={{ color: quantity === 1 ? '#E8442A' : colors.text }}
          >
            {quantity === 1 ? '🗑' : '−'}
          </Text>
        </TouchableOpacity>
        <Text
          className="text-sm font-bold w-5 text-center"
          style={{ color: colors.text }}
        >
          {quantity}
        </Text>
        <TouchableOpacity
          onPress={onIncrease}
          className="w-8 h-8 items-center justify-center"
        >
          <Text className="font-bold text-base" style={{ color: colors.primary }}>
            +
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// Price row in summary
function PriceRow({ label, value, bold, colors }) {
  return (
    <View className="flex-row justify-between items-center py-1.5">
      <Text
        className={bold ? 'text-base font-bold' : 'text-sm'}
        style={{ color: bold ? colors.text : colors.textSecondary }}
      >
        {label}
      </Text>
      <Text
        className={bold ? 'text-base font-bold' : 'text-sm'}
        style={{ color: bold ? colors.primary : colors.textSecondary }}
      >
        {value}
      </Text>
    </View>
  );
}

export default function CartScreen() {
  const { colors }                                        = useTheme();
  const { selectedAddress }                               = useAddress();
  const { items, itemCount, subtotal,
          deliveryFee, serviceFee, total,
          updateQuantity, clearCart }                     = useCart();
  const navigation                                        = useNavigation();
  const insets                                            = useSafeAreaInsets();
  const bottomPadding                                     = useTabBarBottomPadding();

  // Height of the sticky checkout footer so we can offset the scroll content
  const CHECKOUT_BAR_HEIGHT = 72 + insets.bottom;

  // Empty cart state
  if (itemCount === 0) {
    return (
      <ScreenWrapper>
        <View className="flex-1 items-center justify-center px-8">
          <Text className="text-6xl mb-4">🛒</Text>
          <Text
            className="text-xl font-bold text-center"
            style={{ color: colors.text }}
          >
            Your cart is empty
          </Text>
          <Text
            className="text-sm text-center mt-2 mb-6"
            style={{ color: colors.textSecondary }}
          >
            Add some delicious food to get started
          </Text>
          <Button
            onPress={() => navigation.navigate('Home')}
            variant="primary"
          >
            Browse restaurants
          </Button>
        </View>
      </ScreenWrapper>
    );
  }

  const handleCheckout = () => {
    navigation.navigate('Checkout');
  };

  const handleClear = () => {
    Alert.alert(
      'Clear cart?',
      'Remove all items from your cart?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear',  style: 'destructive', onPress: clearCart },
      ]
    );
  };

  return (
    <ScreenWrapper>
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 pt-4 pb-2">
        <Text className="text-2xl font-bold" style={{ color: colors.text }}>
          Your cart
        </Text>
        <TouchableOpacity onPress={handleClear}>
          <Text className="text-sm text-red-400 font-medium">Clear all</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, paddingBottom: bottomPadding + CHECKOUT_BAR_HEIGHT }}
      >
        {/* Cart items */}
        {items.map(item => (
          <CartItem
            key={item.key}
            item={item}
            colors={colors}
            onIncrease={() => updateQuantity(item.key, +1)}
            onDecrease={() => updateQuantity(item.key, -1)}
            onRemove={() => updateQuantity(item.key, -item.quantity)}
          />
        ))}

        {/* Promo code */}
        <TouchableOpacity
          className="flex-row items-center justify-between p-4 rounded-2xl mb-4"
          style={{ backgroundColor: colors.card }}
        >
          <View className="flex-row items-center" style={{ gap: 10 }}>
            <Text style={{ fontSize: 18 }}>🎁</Text>
            <Text className="text-sm font-medium" style={{ color: colors.text }}>
              Add a promo code
            </Text>
          </View>
          <Text style={{ color: colors.textMuted }}>›</Text>
        </TouchableOpacity>

        {/* Delivery address */}
        <TouchableOpacity
          onPress={() => navigation.navigate('AddressList')}
          className="flex-row items-center justify-between p-4 rounded-2xl mb-4"
          style={{ backgroundColor: colors.card }}
          activeOpacity={0.7}
        >
          <View className="flex-row items-center" style={{ gap: 10 }}>
            <Text style={{ fontSize: 18 }}>📍</Text>
            <View>
              <Text className="text-sm font-medium" style={{ color: colors.text }}>
                {selectedAddress ? `Deliver to ${selectedAddress.label}` : 'Select Delivery Address'}
              </Text>
              <Text className="text-xs mt-0.5" style={{ color: colors.textSecondary }}>
                {selectedAddress ? selectedAddress.address : 'No address selected'}
              </Text>
            </View>
          </View>
          <Text className="text-xs font-medium" style={{ color: colors.primary }}>
            Change
          </Text>
        </TouchableOpacity>

        {/* Order summary */}
        <View
          className="p-4 rounded-2xl"
          style={{ backgroundColor: colors.card }}
        >
          <PriceRow
            label="Subtotal"
            value={formatPrice(subtotal)}
            colors={colors}
          />
          <PriceRow
            label="Delivery"
            value={formatPrice(deliveryFee)}
            colors={colors}
          />
          <PriceRow
            label="Service fee"
            value={formatPrice(serviceFee)}
            colors={colors}
          />
          <View
            style={{
              borderTopWidth: 0.5,
              borderTopColor: colors.border,
              marginTop: 8,
              paddingTop: 8,
            }}
          >
            <PriceRow
              label="Total"
              value={formatPrice(total)}
              bold
              colors={colors}
            />
          </View>
        </View>
      </ScrollView>

      {/* Sticky checkout button — sits just above the floating tab bar */}
      <View
        style={{
          position: 'absolute',
          bottom: insets.bottom + 8 + TAB_BAR_HEIGHT + 8,
          left: 0,
          right: 0,
          paddingHorizontal: 16,
          paddingTop: 12,
          paddingBottom: 12,
          backgroundColor: colors.background,
          borderTopWidth: 0.5,
          borderTopColor: colors.border,
          elevation: 10,
        }}
      >
        <Button
          onPress={handleCheckout}
          variant="primary"
          size="lg"
          fullWidth
        >
          Continue to checkout · {formatPrice(total)}
        </Button>
      </View>
    </ScreenWrapper>
  );
}