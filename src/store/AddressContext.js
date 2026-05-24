import { createContext, useContext, useState } from 'react';

const AddressContext = createContext(null);

const DEFAULT_ADDRESSES = [
  {
    id: '1',
    label: 'Home',
    address: '742 Valencia St, San Francisco',
    details: 'CA 94110',
    instructions: 'Leave at the front door',
    latitude: 37.7619,
    longitude: -122.4217,
  },
  {
    id: '2',
    label: 'Work',
    address: '100 Pine St, San Francisco',
    details: 'Suite 400, CA 94111',
    instructions: 'Deliver to reception on 4th floor',
    latitude: 37.7925,
    longitude: -122.3999,
  }
];

export function AddressProvider({ children }) {
  const [addresses, setAddresses] = useState(DEFAULT_ADDRESSES);
  const [selectedAddress, setSelectedAddress] = useState(DEFAULT_ADDRESSES[0]);

  const addAddress = (newAddr) => {
    const addressWithId = {
      ...newAddr,
      id: Math.random().toString(36).substring(2, 9),
    };
    setAddresses((prev) => [addressWithId, ...prev]);
    setSelectedAddress(addressWithId); // Auto-select newly added address
    return addressWithId;
  };

  const updateAddress = (id, updatedFields) => {
    setAddresses((prev) =>
      prev.map((addr) => (addr.id === id ? { ...addr, ...updatedFields } : addr))
    );
    // If the updated address is currently selected, update selectedAddress as well
    if (selectedAddress?.id === id) {
      setSelectedAddress((prev) => ({ ...prev, ...updatedFields }));
    }
  };

  const deleteAddress = (id) => {
    setAddresses((prev) => {
      const filtered = prev.filter((addr) => addr.id !== id);
      // If we deleted the active address, switch to the first available one or null
      if (selectedAddress?.id === id) {
        setSelectedAddress(filtered.length > 0 ? filtered[0] : null);
      }
      return filtered;
    });
  };

  const selectAddress = (id) => {
    const found = addresses.find((addr) => addr.id === id);
    if (found) {
      setSelectedAddress(found);
    }
  };

  return (
    <AddressContext.Provider
      value={{
        addresses,
        selectedAddress,
        addAddress,
        updateAddress,
        deleteAddress,
        selectAddress,
      }}
    >
      {children}
    </AddressContext.Provider>
  );
}

export function useAddress() {
  const context = useContext(AddressContext);
  if (!context) {
    throw new Error('useAddress must be used within an AddressProvider');
  }
  return context;
}
