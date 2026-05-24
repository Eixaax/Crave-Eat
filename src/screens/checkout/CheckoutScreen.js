import { useState } from 'react';
import {
  View, Text, ScrollView,
  TouchableOpacity, Alert
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ScreenWrapper  from '../../components/layout/ScreenWrapper';
import Button         from '../../components/ui/Button';
import { useCart }    from '../../store/CartContext';
import { useTheme }   from '../../store/ThemeContext';
import { useToast }   from '../../store/ToastContext';
import { useAddress } from '../../store/AddressContext';

const formatPrice = (cents) => `$${(cents / 100).toFixed(2)}`;

// Section wrapper card
function Section({ title, children, colors, action }) {
  return (
    <View
      className="rounded-2xl p-4 mb-3"
      style={{ backgroundColor: colors.card }}
    >
      <View className="flex-row items-center justify-between mb-3">
        <Text className="text-base font-bold" style={{ color: colors.text }}>
          {title}
        </Text>
        {action && (
          <TouchableOpacity onPress={action.onPress}>
            <Text className="text-sm font-medium" style={{ color: colors.primary }}>
              {action.label}
            </Text>
          </TouchableOpacity>
        )}
      </View>
      {children}
    </View>
  );
}

// Selectable row (address, payment, delivery speed)
function SelectRow({ icon, title, subtitle, selected, onPress, colors }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="flex-row items-center py-2"
      style={{ gap: 12 }}
    >
      <View
        className="w-9 h-9 rounded-xl items-center justify-center"
        style={{ backgroundColor: colors.input }}
      >
        <Text style={{ fontSize: 18 }}>{icon}</Text>
      </View>
      <View className="flex-1">
        <Text className="text-sm font-semibold" style={{ color: colors.text }}>
          {title}
        </Text>
        {subtitle && (
          <Text className="text-xs mt-0.5" style={{ color: colors.textSecondary }}>
            {subtitle}
          </Text>
        )}
      </View>
      {selected && (
        <Text style={{ color: colors.primary, fontSize: 18 }}>✓</Text>
      )}
    </TouchableOpacity>
  );
}

const DELIVERY_OPTIONS = [
  { id: 'standard', label: 'Standard',  subtitle: 'Today, 30–45 min', price: 0       },
  { id: 'priority', label: 'Priority',  subtitle: 'Today, 15–20 min', price: 299     },
  { id: 'schedule', label: 'Schedule',  subtitle: 'Pick a time',      price: 0       },
];

const TIP_OPTIONS = [0, 200, 350, 600]; // cents

export default function CheckoutScreen() {
  const { colors }                                  = useTheme();
  const { selectedAddress }                         = useAddress();
  const { items, subtotal, deliveryFee,
          serviceFee, total, clearCart }             = useCart();
  const { success, error }                          = useToast();
  const navigation                                  = useNavigation();
  const insets                                      = useSafeAreaInsets();

  const [delivery,  setDelivery]  = useState('standard');
  const [tip,       setTip]       = useState(0);
  const [placing,   setPlacing]   = useState(false);

  const selectedDelivery = DELIVERY_OPTIONS.find(o => o.id === delivery);
  const deliveryExtra    = selectedDelivery?.price ?? 0;
  const grandTotal       = total + deliveryExtra + tip;

  const handlePlaceOrder = async () => {
    setPlacing(true);

    try {
      // Simulate API call
      await new Promise(r => setTimeout(r, 1800));

      clearCart();
      success('Your order is being prepared!', 'Order placed 🎉');

      // Navigate to success screen
      navigation.reset({
        index: 0,
        routes: [{ name: 'OrderSuccess' }],
      });

    } catch (err) {
      error('Please try again', 'Payment failed');
    } finally {
      setPlacing(false);
    }
  };

  return (
    <ScreenWrapper>
      {/* Header */}
      <View className="flex-row items-center px-4 pt-4 pb-2" style={{ gap: 12 }}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={{ fontSize: 22, color: colors.text }}>←</Text>
        </TouchableOpacity>
        <Text className="text-2xl font-bold" style={{ color: colors.text }}>
          Almost there
        </Text>
      </View>
      <Text className="px-4 text-sm mb-3" style={{ color: colors.textSecondary }}>
        Confirm where, how, and a tip for your driver
      </Text>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
      >
        {/* Delivery address */}
        <Section
          title="Delivery address"
          colors={colors}
          action={{ label: 'Change', onPress: () => navigation.navigate('AddressList') }}
        >
          <SelectRow
            icon="📍"
            title={selectedAddress ? selectedAddress.address : 'No Address Selected'}
            subtitle={selectedAddress ? `${selectedAddress.label} · ${selectedAddress.details || ''}` : 'Tap change to select/add address'}
            selected={!!selectedAddress}
            colors={colors}
            onPress={() => navigation.navigate('AddressList')}
          />
        </Section>

        {/* Payment */}
        <Section
          title="Payment"
          colors={colors}
          action={{ label: 'Change', onPress: () => {} }}
        >
          <SelectRow
            icon="💳"
            title="Visa ···· 4242"
            subtitle="Expires 12/26"
            selected
            colors={colors}
          />
        </Section>

        {/* Delivery speed */}
        <Section title="Delivery speed" colors={colors}>
          {DELIVERY_OPTIONS.map((opt, i) => (
            <View key={opt.id}>
              <TouchableOpacity
                onPress={() => setDelivery(opt.id)}
                className="flex-row items-center py-2.5"
                style={{ gap: 12 }}
              >
                {/* Radio button */}
                <View
                  className="w-5 h-5 rounded-full border-2 items-center justify-center"
                  style={{
                    borderColor: delivery === opt.id
                      ? colors.primary
                      : colors.border,
                  }}
                >
                  {delivery === opt.id && (
                    <View
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: colors.primary }}
                    />
                  )}
                </View>

                <View className="flex-1">
                  <Text className="text-sm font-semibold"
                    style={{ color: colors.text }}>
                    {opt.label}
                  </Text>
                  <Text className="text-xs mt-0.5"
                    style={{ color: colors.textSecondary }}>
                    {opt.subtitle}
                  </Text>
                </View>

                <Text className="text-sm font-medium"
                  style={{ color: opt.price > 0 ? colors.primary : colors.textSecondary }}>
                  {opt.price > 0 ? `+${formatPrice(opt.price)}` : 'Free'}
                </Text>
              </TouchableOpacity>

              {/* Divider between options */}
              {i < DELIVERY_OPTIONS.length - 1 && (
                <View style={{ height: 0.5, backgroundColor: colors.border }} />
              )}
            </View>
          ))}
        </Section>

        {/* Tip */}
        <Section title="Tip your driver" colors={colors}>
          <View className="flex-row" style={{ gap: 8 }}>
            {TIP_OPTIONS.map(amount => (
              <TouchableOpacity
                key={amount}
                onPress={() => setTip(amount)}
                className="flex-1 py-2.5 rounded-xl items-center border"
                style={{
                  borderColor: tip === amount ? colors.primary : colors.border,
                  backgroundColor: tip === amount
                    ? colors.primary + '15'
                    : colors.card,
                }}
              >
                <Text
                  className="text-sm font-semibold"
                  style={{
                    color: tip === amount ? colors.primary : colors.textSecondary,
                  }}
                >
                  {amount === 0 ? 'None' : formatPrice(amount)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Section>

        {/* Order summary */}
        <Section title="Order summary" colors={colors}>
          {items.map(item => (
            <View
              key={item.key}
              className="flex-row justify-between py-1"
            >
              <Text className="text-sm" style={{ color: colors.textSecondary }}>
                {item.quantity}x {item.dish.name}
              </Text>
              <Text className="text-sm" style={{ color: colors.textSecondary }}>
                {formatPrice(item.unitPrice * item.quantity)}
              </Text>
            </View>
          ))}

          <View style={{
            height: 0.5,
            backgroundColor: colors.border,
            marginVertical: 8,
          }} />

          {[
            { label: 'Subtotal',     value: subtotal },
            { label: 'Delivery',     value: deliveryFee + deliveryExtra },
            { label: 'Service fee',  value: serviceFee },
            { label: 'Driver tip',   value: tip },
          ].map(row => (
            <View key={row.label} className="flex-row justify-between py-1">
              <Text className="text-sm" style={{ color: colors.textSecondary }}>
                {row.label}
              </Text>
              <Text className="text-sm" style={{ color: colors.textSecondary }}>
                {formatPrice(row.value)}
              </Text>
            </View>
          ))}
        </Section>

      </ScrollView>

      {/* Sticky place order button */}
      <View
        className="absolute bottom-0 left-0 right-0 px-4 pt-3"
        style={{
          backgroundColor: colors.background,
          borderTopWidth: 0.5,
          borderTopColor: colors.border,
          elevation: 10,
          paddingBottom: Math.max(insets.bottom, 16),
        }}
      >
        <Button
          onPress={handlePlaceOrder}
          loading={placing}
          variant="primary"
          size="lg"
          fullWidth
          disabled={placing}
        >
          {placing
            ? 'Placing order...'
            : `Place order · ${formatPrice(grandTotal)}`
          }
        </Button>
      </View>
    </ScreenWrapper>
  );
}