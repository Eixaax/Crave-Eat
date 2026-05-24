import { useState, useEffect, useRef } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ActivityIndicator, ScrollView, Keyboard, StyleSheet
} from 'react-native';
import { Map as MapView, MapUserLocation } from '../../components/ui/map';
import * as Location from 'expo-location';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import axios from 'axios';
import {
  ChevronLeft, Search, MapPin, X, Navigation
} from 'lucide-react-native';
import { useTheme } from '../../store/ThemeContext';
import { useAddress } from '../../store/AddressContext';
import { useToast } from '../../store/ToastContext';
import Button from '../../components/ui/Button';

const DEFAULT_LAT = 6.9214;
const DEFAULT_LNG = 122.0790;

export default function AddressMapScreen() {
  const { colors, isDark } = useTheme();
  const { addAddress, updateAddress } = useAddress();
  const { success, error } = useToast();
  const navigation = useNavigation();
  const route = useRoute();
  const insets = useSafeAreaInsets();

  const addressToEdit = route.params?.addressToEdit;

  const [region, setRegion] = useState({
    latitude: addressToEdit?.latitude || DEFAULT_LAT,
    longitude: addressToEdit?.longitude || DEFAULT_LNG,
    latitudeDelta: 0.005,
    longitudeDelta: 0.005,
  });

  const [addressText, setAddressText] = useState(addressToEdit?.address || '');
  const [detailsText, setDetailsText] = useState(addressToEdit?.details || '');
  const [instructions, setInstructions] = useState(addressToEdit?.instructions || '');
  const [label, setLabel] = useState(addressToEdit?.label || 'Home');

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [geocoding, setGeocoding] = useState(false);
  const [saving, setSaving] = useState(false);
  const [cardHeight, setCardHeight] = useState(370);

  const mapViewRef = useRef(null);
  const isInitialMount = useRef(true);

  const INITIAL_LNG = addressToEdit?.longitude || DEFAULT_LNG;
  const INITIAL_LAT = addressToEdit?.latitude || DEFAULT_LAT;

  const geocodeTimer = useRef(null);

  const reverseGeocode = async (lat, lng) => {
    setGeocoding(true);
    try {
      const response = await axios.get('https://nominatim.openstreetmap.org/reverse', {
        params: { lat, lon: lng, format: 'json', addressdetails: 1 },
        headers: {
          'User-Agent': 'ZamboangaCityApp/1.0 (contact@zamboangacity.app)',
          'Accept-Language': 'en',
          'Referer': 'https://zamboangacity.app',
        },
      });
      if (response.data?.display_name) {
        setAddressText(response.data.display_name);
        const addr = response.data.address;
        if (!detailsText) {
          const city = addr.city || addr.town || addr.village || '';
          const state = addr.state || '';
          const postal = addr.postcode || '';
          setDetailsText([city, state, postal].filter(Boolean).join(', '));
        }
      }
    } catch (err) {
      console.warn('Reverse geocoding error:', err);
    } finally {
      setGeocoding(false);
    }
  };

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      if (!addressToEdit) {
        reverseGeocode(region.latitude, region.longitude);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = async () => {
  if (!searchQuery.trim()) return;
  setSearching(true);
  Keyboard.dismiss();
  try {
    const response = await axios.get(
      `https://nominatim.openstreetmap.org/search`,
      {
        params: {
          q: searchQuery + '*',
          format: 'json',
          limit: 5,
          addressdetails: 1,
          viewbox: '121.8,7.2,122.3,6.7', // west,north,east,south
          bounded: 1,                       // strictly restrict to Zamboanga City
        },
        headers: {
          'User-Agent': 'ZamboangaCityApp/1.0 (contact@zamboangacity.app)',
          'Accept-Language': 'en',
          'Referer': 'https://zamboangacity.app',
        },
      }
    );
    setSearchResults(response.data || []);
    if (response.data?.length === 0) {
      error('Only locations within Zamboanga City are supported', 'Location not found');
    }
  } catch (err) {
    console.warn('Search error:', err);
    error('Could not connect to map service', 'Search failed');
  } finally {
    setSearching(false);
  }
};

  const handleSelectSearchResult = (result) => {
    const lat = parseFloat(result.lat);
    const lon = parseFloat(result.lon);
    setRegion({ latitude: lat, longitude: lon, latitudeDelta: 0.005, longitudeDelta: 0.005 });
    mapViewRef.current?.cameraRef?.current?.flyTo([lon, lat], 1000);
    setAddressText(result.display_name);
    const addr = result.address;
    if (addr) {
      const city = addr.city || addr.town || addr.village || '';
      const state = addr.state || '';
      const postcode = addr.postcode || '';
      setDetailsText([city, state, postcode].filter(Boolean).join(', '));
    }
    setSearchResults([]);
    setSearchQuery('');
  };

  const handleRegionChangeComplete = (newRegion) => {
    const diffLat = Math.abs(newRegion.latitude - region.latitude);
    const diffLng = Math.abs(newRegion.longitude - region.longitude);
    setRegion(newRegion);
    if (diffLat > 0.0001 || diffLng > 0.0001) {
      clearTimeout(geocodeTimer.current);
      geocodeTimer.current = setTimeout(() => {
        reverseGeocode(newRegion.latitude, newRegion.longitude);
      }, 800);
    }
  };

  const handleLocateMe = async () => {
    try {
      setGeocoding(true);
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        error('Permission to access location was denied', 'Permission Denied');
        setGeocoding(false);
        return;
      }
      const location = await Location.getCurrentPositionAsync({});
      const newRegion = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.005,
        longitudeDelta: 0.005,
      };
      setRegion(newRegion);
      // Use padding so the dot is centered in the VISIBLE area above the bottom card,
      // not the mathematical center of the full screen.
      mapViewRef.current?.cameraRef?.current?.easeTo({
        center: [location.coords.longitude, location.coords.latitude],
        zoom: 16,
        duration: 1200,
        padding: { top: 0, bottom: cardHeight, left: 0, right: 0 },
      });
      reverseGeocode(location.coords.latitude, location.coords.longitude);
      success('Found your location!', 'Location updated');
    } catch (err) {
      console.warn('Error getting location', err);
      error('Could not get your current location', 'Location Error');
      setGeocoding(false);
    }
  };

  const handleSave = async () => {
    if (!addressText.trim()) {
      error('Please enter or select a valid address', 'Missing Address');
      return;
    }
    setSaving(true);
    try {
      const addressData = {
        label,
        address: addressText,
        details: detailsText,
        instructions,
        latitude: region.latitude,
        longitude: region.longitude,
      };
      if (addressToEdit) {
        updateAddress(addressToEdit.id, addressData);
        success('Your address details have been updated.', 'Address Saved');
      } else {
        addAddress(addressData);
        success('New address has been added successfully.', 'Address Saved');
      }
      navigation.goBack();
    } catch (err) {
      error('Something went wrong. Please try again.', 'Error Saving');
    } finally {
      setSaving(false);
    }
  };

  // ─── Shared style tokens ────────────────────────────────────────
  const cardShadow = {
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 5,
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>

      {/* ── MAP: absolute full-screen background ── */}
      <MapView
        ref={mapViewRef}
        style={StyleSheet.absoluteFillObject}
        center={[INITIAL_LNG, INITIAL_LAT]}
        zoom={15}
        maxBounds={[121.9000, 6.8500, 122.3500, 7.3000]}
        onRegionDidChange={(e) => {
          const [longitude, latitude] = e.nativeEvent.center;
          handleRegionChangeComplete({
            latitude,
            longitude,
            latitudeDelta: region.latitudeDelta,
            longitudeDelta: region.longitudeDelta,
          });
        }}
      >
        <MapUserLocation visible={true} showHeading={true} showAccuracy={false} />
      </MapView>



      {/* ── TOP BAR ── */}
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          paddingTop: Math.max(insets.top, 12),
          paddingHorizontal: 16,
          gap: 8,
          zIndex: 20,
        }}
      >
        {/* Row: back + search + button */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{
              width: 40, height: 40, borderRadius: 20,
              alignItems: 'center', justifyContent: 'center',
              backgroundColor: colors.card,
              borderWidth: 1, borderColor: colors.border,
              ...cardShadow,
            }}
          >
            <ChevronLeft size={20} color={colors.text} />
          </TouchableOpacity>

          <View
            style={{
              flex: 1, flexDirection: 'row', alignItems: 'center',
              height: 40, paddingHorizontal: 12, borderRadius: 20,
              backgroundColor: colors.card,
              borderWidth: 1, borderColor: colors.border,
              ...cardShadow,
            }}
          >
            <Search size={16} color={colors.textSecondary} />
            <TextInput
              placeholder="Search street, city, landmark..."
              placeholderTextColor={colors.textMuted}
              value={searchQuery}
              onChangeText={setSearchQuery}
              onSubmitEditing={handleSearch}
              returnKeyType="search"
              style={{
                flex: 1, height: '100%', marginLeft: 8,
                fontSize: 13, fontWeight: '500', color: colors.text,
              }}
            />
            {!!searchQuery && (
              <TouchableOpacity onPress={() => setSearchQuery('')} style={{ padding: 4 }}>
                <X size={14} color={colors.textSecondary} />
              </TouchableOpacity>
            )}
          </View>

          <TouchableOpacity
            onPress={handleSearch}
            style={{
              height: 40, paddingHorizontal: 16,
              borderRadius: 20, alignItems: 'center', justifyContent: 'center',
              backgroundColor: colors.primary, ...cardShadow,
            }}
          >
            {searching
              ? <ActivityIndicator size="small" color="#fff" />
              : <Text style={{ color: '#fff', fontSize: 12, fontWeight: '700' }}>Search</Text>
            }
          </TouchableOpacity>
        </View>

        {/* Search Results dropdown */}
        {searchResults.length > 0 && (
          <View
            style={{
              borderRadius: 16, borderWidth: 1,
              backgroundColor: colors.card, borderColor: colors.border,
              maxHeight: 220, overflow: 'hidden', ...cardShadow,
            }}
          >
            <View
              style={{
                flexDirection: 'row', alignItems: 'center',
                justifyContent: 'space-between',
                paddingHorizontal: 12, paddingVertical: 8,
                borderBottomWidth: 1, borderColor: colors.border,
              }}
            >
              <Text style={{ fontSize: 11, fontWeight: '700', color: colors.textSecondary }}>
                Search Results
              </Text>
              <TouchableOpacity onPress={() => setSearchResults([])}>
                <Text style={{ fontSize: 11, fontWeight: '700', color: colors.primary }}>Clear</Text>
              </TouchableOpacity>
            </View>
            <ScrollView keyboardShouldPersistTaps="handled">
              {searchResults.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => handleSelectSearchResult(item)}
                  style={{
                    flexDirection: 'row', alignItems: 'center',
                    paddingHorizontal: 12, paddingVertical: 10,
                    borderBottomWidth: 1, borderColor: colors.border,
                  }}
                >
                  <MapPin size={14} color={colors.textSecondary} style={{ marginRight: 8 }} />
                  <Text numberOfLines={2} style={{ fontSize: 12, flex: 1, color: colors.text }}>
                    {item.display_name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}
      </View>

      {/* ── ZOOM +/- CONTROLS ── */}
      <View
        style={{
          position: 'absolute',
          right: 16,
          top: Math.max(insets.top, 12) + 56,
          zIndex: 10,
          borderRadius: 10,
          borderWidth: 1,
          borderColor: colors.border,
          backgroundColor: colors.card,
          overflow: 'hidden',
          ...cardShadow,
        }}
      >
        <TouchableOpacity
          onPress={() => {
            mapViewRef.current?.mapRef?.current?.getZoom?.().then(z => {
              mapViewRef.current?.cameraRef?.current?.easeTo({ zoom: (z || 15) + 1, duration: 300 });
            });
          }}
          style={{ width: 36, height: 36, alignItems: 'center', justifyContent: 'center' }}
        >
          <Text style={{ fontSize: 22, fontWeight: '500', color: colors.text, lineHeight: 28 }}>+</Text>
        </TouchableOpacity>
        <View style={{ height: 1, backgroundColor: colors.border }} />
        <TouchableOpacity
          onPress={() => {
            mapViewRef.current?.mapRef?.current?.getZoom?.().then(z => {
              mapViewRef.current?.cameraRef?.current?.easeTo({ zoom: (z || 15) - 1, duration: 300 });
            });
          }}
          style={{ width: 36, height: 36, alignItems: 'center', justifyContent: 'center' }}
        >
          <Text style={{ fontSize: 22, fontWeight: '500', color: colors.text, lineHeight: 28 }}>−</Text>
        </TouchableOpacity>
      </View>

      {/* ── LOCATE ME BUTTON — sits just above the bottom card ── */}
      <TouchableOpacity
        onPress={handleLocateMe}
        style={{
          position: 'absolute',
          right: 16,
          bottom: cardHeight + 16,
          width: 44, height: 44,
          borderRadius: 22,
          alignItems: 'center', justifyContent: 'center',
          backgroundColor: colors.primary,
          zIndex: 20,
          elevation: 8,
          shadowColor: '#000',
          shadowOpacity: 0.25,
          shadowRadius: 8,
        }}
      >
        <Navigation size={20} color="#fff" />
      </TouchableOpacity>

      {/* ── BOTTOM FORM SHEET ── */}
      <View
        onLayout={(e) => setCardHeight(e.nativeEvent.layout.height)}
        style={{
          position: 'absolute',
          bottom: 0, left: 0, right: 0,
          backgroundColor: colors.card,
          borderTopLeftRadius: 28,
          borderTopRightRadius: 28,
          borderTopWidth: 1,
          borderColor: colors.border,
          paddingTop: 16,
          paddingHorizontal: 16,
          paddingBottom: Math.max(insets.bottom, 16),
          elevation: 24,
          shadowColor: '#000',
          shadowOpacity: 0.18,
          shadowRadius: 16,
          zIndex: 15,
        }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          contentContainerStyle={{ gap: 12 }}
          style={{ maxHeight: 340 }}
        >
          <Text style={{ fontSize: 18, fontWeight: '700', color: colors.text }}>
            {addressToEdit ? 'Edit Address Details' : 'Delivery Address Details'}
          </Text>

          {/* Street Address */}
          <View style={{ gap: 4 }}>
            <Text style={{ fontSize: 11, fontWeight: '700', color: colors.textSecondary }}>
              Street Address
            </Text>
            <TextInput
              value={addressText}
              onChangeText={setAddressText}
              placeholder="Address (dragging map auto-fills this)"
              placeholderTextColor={colors.textMuted}
              style={{
                height: 44, paddingHorizontal: 14, borderRadius: 12,
                borderWidth: 1, fontSize: 13, fontWeight: '500',
                color: colors.text, borderColor: colors.border,
                backgroundColor: colors.input,
              }}
            />
          </View>

          {/* Apartment / Suite */}
          <View style={{ gap: 4 }}>
            <Text style={{ fontSize: 11, fontWeight: '700', color: colors.textSecondary }}>
              Apartment / Suite / Floor (Optional)
            </Text>
            <TextInput
              value={detailsText}
              onChangeText={setDetailsText}
              placeholder="Apt 4B, 3rd Floor, etc."
              placeholderTextColor={colors.textMuted}
              style={{
                height: 44, paddingHorizontal: 14, borderRadius: 12,
                borderWidth: 1, fontSize: 13, fontWeight: '500',
                color: colors.text, borderColor: colors.border,
                backgroundColor: colors.input,
              }}
            />
          </View>

          {/* Delivery Instructions */}
          <View style={{ gap: 4 }}>
            <Text style={{ fontSize: 11, fontWeight: '700', color: colors.textSecondary }}>
              Delivery Instructions (Optional)
            </Text>
            <TextInput
              value={instructions}
              onChangeText={setInstructions}
              placeholder="e.g. Leave at front door, ring bell..."
              placeholderTextColor={colors.textMuted}
              style={{
                height: 44, paddingHorizontal: 14, borderRadius: 12,
                borderWidth: 1, fontSize: 13, fontWeight: '500',
                color: colors.text, borderColor: colors.border,
                backgroundColor: colors.input,
              }}
            />
          </View>

          {/* Label As */}
          <View style={{ gap: 6 }}>
            <Text style={{ fontSize: 11, fontWeight: '700', color: colors.textSecondary }}>
              Label As
            </Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {['Home', 'Work', 'Other'].map((item) => {
                const isSelected = label === item;
                return (
                  <TouchableOpacity
                    key={item}
                    onPress={() => setLabel(item)}
                    style={{
                      flex: 1, paddingVertical: 8,
                      borderRadius: 12, alignItems: 'center',
                      borderWidth: 1,
                      borderColor: isSelected ? colors.primary : colors.border,
                      backgroundColor: isSelected ? colors.primary + '15' : colors.input,
                    }}
                  >
                    <Text style={{
                      fontSize: 12, fontWeight: '700',
                      color: isSelected ? colors.primary : colors.textSecondary,
                    }}>
                      {item === 'Home' ? '🏠 ' : item === 'Work' ? '💼 ' : '📍 '}{item}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Save Button */}
          <View style={{ marginTop: 4 }}>
            <Button
              onPress={handleSave}
              loading={saving}
              variant="primary"
              size="lg"
              fullWidth
              disabled={saving || geocoding || !addressText}
            >
              {saving ? 'Saving...' : 'Confirm Address'}
            </Button>
          </View>
        </ScrollView>
      </View>

    </View>
  );
}
