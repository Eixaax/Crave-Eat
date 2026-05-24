import { useState } from 'react';
import {
  View, Text, Image, ScrollView,
  TouchableOpacity, Alert, Platform
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Button from '../../components/ui/Button';
import { useCart } from '../../store/CartContext';
import { useToast } from '../../store/ToastContext';

// ── Mock dish data ─────────────────────────────────────────────
const DISH = {
  id: 'd1',
  name: 'Margherita DOC',
  restaurant: 'Sunfire Pizzeria',
  image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800',
  price: 1695,           // in cents → $16.95
  rating: 4.9,
  reviews: 91,
  tag: 'Vegetarian',
  description: 'San Marzano tomatoes, fior di latte, basil, extra-virgin olive oil.',
  badge: 'Popular',
  sizes: [
    { id: 's', label: 'Small', price: 0 },
    { id: 'm', label: 'Medium', price: 300 },
    { id: 'l', label: 'Large', price: 500 },
  ],
  addons: [
    { id: 'a1', label: 'Extra cheese', price: 150 },
    { id: 'a2', label: 'Side salad',   price: 450 },
    { id: 'a3', label: 'Garlic bread', price: 250 },
  ],
};

// ── Helper ─────────────────────────────────────────────────────
const formatPrice = (cents) => `$${(cents / 100).toFixed(2)}`;

export default function DishDetailScreen({ route, navigation }) {
  const { addItem } = useCart();          // ← get addItem from context
  const { success }  = useToast();
  const insets = useSafeAreaInsets();
  const [adding, setAdding] = useState(false);
  // State
  const [selectedSize,   setSelectedSize]   = useState('m');
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [quantity,       setQuantity]       = useState(1);

  // Computed total
  const sizeExtra  = DISH.sizes.find(s => s.id === selectedSize)?.price ?? 0;
  const addonTotal = selectedAddons.reduce((sum, id) => {
    const addon = DISH.addons.find(a => a.id === id);
    return sum + (addon?.price ?? 0);
  }, 0);
  const unitPrice = DISH.price + sizeExtra + addonTotal;
  const total     = unitPrice * quantity;

  // Handlers
  const toggleAddon = (id) => {
    setSelectedAddons(prev =>
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    );
  };

  const handleAddToCart = async () => {
    setAdding(true);
    await new Promise(r => setTimeout(r, 400));

    addItem(DISH, {
      size:     selectedSize,
      addons:   selectedAddons,
      quantity,
    });

    success(
      `${quantity}x ${DISH.name} added`,
      'Added to cart 🛒'
    );

    setAdding(false);
    navigation.goBack();
  };

  return (
    <View className="flex-1 bg-white">

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Hero image */}
        <View className="relative">
          <Image
            source={{ uri: DISH.image }}
            className="w-full h-72"
            resizeMode="cover"
          />
          {/* Back button overlay */}
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="absolute left-4 w-10 h-10 bg-white rounded-full items-center justify-center"
            style={{ elevation: 4, top: insets.top + (Platform.OS === 'android' ? 8 : 4) }}
          >
            <Text className="text-lg">←</Text>
          </TouchableOpacity>

          {/* Popular badge */}
          {DISH.badge && (
            <View className="absolute top-4 right-4 bg-primary px-3 py-1 rounded-full">
              <Text className="text-white text-xs font-bold">{DISH.badge}</Text>
            </View>
          )}
        </View>

        <View className="px-4 pt-4">

          {/* Title row */}
          <View className="flex-row items-start justify-between">
            <View className="flex-1 mr-4">
              <Text className="text-2xl font-bold text-black">{DISH.name}</Text>
              <Text className="text-sm text-gray-500 mt-1">{DISH.restaurant}</Text>
            </View>
            <Text className="text-2xl font-bold text-primary">
              {formatPrice(DISH.price)}
            </Text>
          </View>

          {/* Rating + tag */}
          <View className="flex-row items-center mt-2" style={{ gap: 8 }}>
            <Text className="text-sm text-gray-600">⭐ {DISH.rating}</Text>
            <Text className="text-gray-300">·</Text>
            <Text className="text-sm text-gray-600">{DISH.reviews} reviews</Text>
            <Text className="text-gray-300">·</Text>
            <Text className="text-sm text-green-600">🌿 {DISH.tag}</Text>
          </View>

          {/* Description */}
          <Text className="text-sm text-gray-500 mt-3 leading-5">
            {DISH.description}
          </Text>

          {/* ── Size selector ── */}
          <Text className="text-base font-bold text-black mt-6 mb-3">
            Choose size
          </Text>
          <View className="flex-row" style={{ gap: 8 }}>
            {DISH.sizes.map(size => (
              <TouchableOpacity
                key={size.id}
                onPress={() => setSelectedSize(size.id)}
                className={`flex-1 py-2.5 rounded-xl border items-center ${
                  selectedSize === size.id
                    ? 'bg-primary border-primary'
                    : 'bg-white border-gray-200'
                }`}
              >
                <Text className={`text-sm font-semibold ${
                  selectedSize === size.id ? 'text-white' : 'text-gray-700'
                }`}>
                  {size.label}
                </Text>
                {size.price > 0 && (
                  <Text className={`text-xs mt-0.5 ${
                    selectedSize === size.id ? 'text-white/80' : 'text-gray-400'
                  }`}>
                    +{formatPrice(size.price)}
                  </Text>
                )}
              </TouchableOpacity>
            ))}
          </View>

          {/* ── Add-ons ── */}
          <Text className="text-base font-bold text-black mt-6 mb-3">
            Add-ons
          </Text>
          <View style={{ gap: 8 }}>
            {DISH.addons.map(addon => {
              const isSelected = selectedAddons.includes(addon.id);
              return (
                <TouchableOpacity
                  key={addon.id}
                  onPress={() => toggleAddon(addon.id)}
                  className={`flex-row items-center justify-between p-3 rounded-xl border ${
                    isSelected ? 'border-primary bg-orange-50' : 'border-gray-100 bg-white'
                  }`}
                >
                  <View className="flex-row items-center" style={{ gap: 10 }}>
                    {/* Checkbox */}
                    <View className={`w-5 h-5 rounded border-2 items-center justify-center ${
                      isSelected ? 'bg-primary border-primary' : 'border-gray-300'
                    }`}>
                      {isSelected && (
                        <Text className="text-white text-xs font-bold">✓</Text>
                      )}
                    </View>
                    <Text className="text-sm text-black">{addon.label}</Text>
                  </View>
                  <Text className="text-sm text-gray-500">
                    +{formatPrice(addon.price)}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Bottom padding so content clears the sticky footer */}
          <View className="h-28" />
        </View>
      </ScrollView>

      {/* ── Sticky bottom bar ── */}
      <View
        className="absolute bottom-0 left-0 right-0 bg-white px-4 pt-3 border-t border-gray-100"
        style={{ elevation: 10, paddingBottom: Math.max(insets.bottom, 16) }}
      >
        <View className="flex-row items-center justify-between">

          {/* Quantity control */}
          <View className="flex-row items-center bg-gray-100 rounded-full" style={{ gap: 0 }}>
            <TouchableOpacity
              onPress={() => setQuantity(q => Math.max(1, q - 1))}
              className="w-10 h-10 items-center justify-center"
            >
              <Text className="text-lg font-bold text-gray-700">−</Text>
            </TouchableOpacity>
            <Text className="text-base font-bold text-black w-6 text-center">
              {quantity}
            </Text>
            <TouchableOpacity
              onPress={() => setQuantity(q => q + 1)}
              className="w-10 h-10 items-center justify-center"
            >
              <Text className="text-lg font-bold text-primary">+</Text>
            </TouchableOpacity>
          </View>

          {/* Add to cart button */}
          <Button
            onPress={handleAddToCart}
            variant="primary"
            size="md"
          >
            Add to cart · {formatPrice(total)}
          </Button>

        </View>
      </View>

    </View>
  );
}