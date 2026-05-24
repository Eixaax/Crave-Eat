import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import { useAddress } from '../../store/AddressContext';
import { useTheme } from '../../store/ThemeContext';
import Button from '../../components/ui/Button';

export default function AddressListScreen() {
  const { colors } = useTheme();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { addresses, selectedAddress, selectAddress, deleteAddress } = useAddress();

  const handleSelectAddress = (id) => {
    selectAddress(id);
    navigation.goBack();
  };

  const getLabelIcon = (label) => {
    switch (label.toLowerCase()) {
      case 'home':
        return '🏠';
      case 'work':
        return '💼';
      default:
        return '📍';
    }
  };

  return (
    <ScreenWrapper>
      {/* Header */}
      <View className="flex-row items-center px-4 pt-4 pb-2 border-b" style={{ gap: 12, borderColor: colors.border }}>
        <TouchableOpacity onPress={() => navigation.goBack()} className="p-1">
          <Text style={{ fontSize: 22, color: colors.text }}>←</Text>
        </TouchableOpacity>
        <Text className="text-xl font-bold" style={{ color: colors.text }}>
          My Addresses
        </Text>
      </View>

      {/* Address List */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
      >
        {addresses.length === 0 ? (
          <View className="items-center justify-center py-20">
            <Text style={{ fontSize: 48 }}>📍</Text>
            <Text className="text-base font-semibold mt-4" style={{ color: colors.text }}>
              No addresses saved yet
            </Text>
            <Text className="text-sm mt-1 text-center px-8" style={{ color: colors.textSecondary }}>
              Add a delivery address to view nearby kitchens and order delicious food.
            </Text>
          </View>
        ) : (
          addresses.map((addr) => {
            const isSelected = selectedAddress?.id === addr.id;
            return (
              <TouchableOpacity
                key={addr.id}
                onPress={() => handleSelectAddress(addr.id)}
                activeOpacity={0.8}
                className="rounded-2xl p-4 mb-3 border-2 flex-row justify-between items-start"
                style={{
                  backgroundColor: colors.card,
                  borderColor: isSelected ? colors.primary : colors.border,
                  elevation: isSelected ? 2 : 0,
                  shadowColor: colors.primary,
                  shadowOpacity: isSelected ? 0.08 : 0,
                  shadowRadius: 4,
                }}
              >
                <View className="flex-1 mr-3" style={{ gap: 4 }}>
                  <View className="flex-row items-center" style={{ gap: 6 }}>
                    <Text style={{ fontSize: 16 }}>{getLabelIcon(addr.label)}</Text>
                    <Text className="font-bold text-sm" style={{ color: colors.text }}>
                      {addr.label}
                    </Text>
                    {isSelected && (
                      <View
                        className="px-2 py-0.5 rounded-full"
                        style={{ backgroundColor: colors.primary + '20' }}
                      >
                        <Text className="text-xs font-semibold" style={{ color: colors.primary }}>
                          Active
                        </Text>
                      </View>
                    )}
                  </View>

                  <Text className="text-sm font-semibold" style={{ color: colors.text }}>
                    {addr.address}
                  </Text>

                  {addr.details ? (
                    <Text className="text-xs" style={{ color: colors.textSecondary }}>
                      {addr.details}
                    </Text>
                  ) : null}

                  {addr.instructions ? (
                    <Text className="text-xs italic" style={{ color: colors.textMuted }}>
                      💬 {addr.instructions}
                    </Text>
                  ) : null}
                </View>

                {/* Actions */}
                <View className="flex-row items-center" style={{ gap: 8 }}>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('AddressMap', { addressToEdit: addr })}
                    className="w-8 h-8 rounded-xl items-center justify-center border"
                    style={{ borderColor: colors.border, backgroundColor: colors.input }}
                  >
                    <Text style={{ fontSize: 14, color: colors.text }}>✏️</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => deleteAddress(addr.id)}
                    className="w-8 h-8 rounded-xl items-center justify-center border border-red-200"
                    style={{ backgroundColor: colors.isDark ? '#3A1A1A' : '#FFF5F5' }}
                  >
                    <Text style={{ fontSize: 14 }}>🗑️</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            );
          })
        )}
      </ScrollView>

      {/* Floating Add Button */}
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
          onPress={() => navigation.navigate('AddressMap')}
          variant="primary"
          size="lg"
          fullWidth
        >
          ➕ Add New Address
        </Button>
      </View>
    </ScreenWrapper>
  );
}
