import {
  createContext, useContext, useState,
  useCallback, useRef
} from 'react';
import {
  View, Text, Animated,
  TouchableOpacity
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ToastContext = createContext(null);

// Single toast component
function Toast({ toast, onDismiss }) {
  const opacity    = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(-20)).current;

  // Animate in on mount
  Animated.parallel([
    Animated.spring(opacity,    { toValue: 1, useNativeDriver: true }),
    Animated.spring(translateY, { toValue: 0, useNativeDriver: true }),
  ]).start();

  const dismiss = () => {
    Animated.parallel([
      Animated.timing(opacity,    { toValue: 0, duration: 200, useNativeDriver: true }),
      Animated.timing(translateY, { toValue: -20, duration: 200, useNativeDriver: true }),
    ]).start(() => onDismiss(toast.id));
  };

  const bgColors = {
    success: '#1D9E75',
    error:   '#E8442A',
    info:    '#378ADD',
    warning: '#BA7517',
  };

  const icons = {
    success: '✅',
    error:   '❌',
    info:    'ℹ️',
    warning: '⚠️',
  };

  return (
    <Animated.View
      style={{
        opacity,
        transform: [{ translateY }],
        backgroundColor: bgColors[toast.type] || bgColors.info,
        marginBottom: 8,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
        gap: 10,
      }}
    >
      <Text style={{ fontSize: 16 }}>{icons[toast.type]}</Text>
      <View style={{ flex: 1 }}>
        {toast.title && (
          <Text style={{ color: '#fff', fontWeight: '600', fontSize: 14 }}>
            {toast.title}
          </Text>
        )}
        <Text style={{ color: '#fff', fontSize: 13, opacity: 0.9 }}>
          {toast.message}
        </Text>
      </View>
      <TouchableOpacity onPress={dismiss}>
        <Text style={{ color: '#fff', opacity: 0.7, fontSize: 18 }}>✕</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

// Toast container — fixed at top of screen, respects safe area
function ToastContainer({ toasts, onDismiss }) {
  const insets = useSafeAreaInsets();
  if (toasts.length === 0) return null;

  return (
    <View
      style={{
        position: 'absolute',
        top: insets.top + 8,
        left: Math.max(insets.left, 16),
        right: Math.max(insets.right, 16),
        zIndex: 9999,
      }}
    >
      {toasts.map(t => (
        <Toast key={t.id} toast={t} onDismiss={onDismiss} />
      ))}
    </View>
  );
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timerRef = useRef({});

  const dismiss = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
    clearTimeout(timerRef.current[id]);
  }, []);

  const show = useCallback(({
    message,
    title,
    type = 'info',
    duration = 3000,
  }) => {
    const id = Date.now().toString();

    setToasts(prev => [...prev, { id, message, title, type }]);

    // Auto-dismiss after duration
    timerRef.current[id] = setTimeout(() => {
      dismiss(id);
    }, duration);

    return id;
  }, [dismiss]);

  // Convenience methods
  const success = useCallback((message, title) =>
    show({ message, title, type: 'success' }), [show]);
  const error = useCallback((message, title) =>
    show({ message, title, type: 'error' }), [show]);
  const info = useCallback((message, title) =>
    show({ message, title, type: 'info' }), [show]);

  return (
    <ToastContext.Provider value={{ show, success, error, info, dismiss }}>
      {children}
      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used inside ToastProvider');
  return context;
}