import { Ionicons } from '@expo/vector-icons';
import {
  NavigationContainer,
  useNavigationContainerRef,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useFonts } from '@expo-google-fonts/playfair-display';
import {
  PlayfairDisplay_600SemiBold,
  PlayfairDisplay_700Bold,
} from '@expo-google-fonts/playfair-display';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import FloatingCartButton from './components/FloatingCartButton';
import { colors, fonts } from './constants/theme';
import BookDetailsScreen from './screens/BookDetailsScreen';
import CartScreen from './screens/CartScreen';
import CheckoutScreen from './screens/CheckoutScreen';
import HomeScreen from './screens/HomeScreen';
import LibraryScreen from './screens/LibraryScreen';
import SearchScreen from './screens/SearchScreen';
import { registerFabRef } from './store/fabStore';
import useCartStore from './store/cartStore';
import { MainTabParamList, RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

const TAB_ICON_NAMES: Record<
  keyof MainTabParamList,
  { active: keyof typeof Ionicons.glyphMap; inactive: keyof typeof Ionicons.glyphMap }
> = {
  Home: { active: 'home', inactive: 'home-outline' },
  Search: { active: 'search', inactive: 'search-outline' },
  Cart: { active: 'cart', inactive: 'cart-outline' },
  Library: { active: 'library', inactive: 'library-outline' },
};

const BackButton: React.FC<{ onPress: () => void }> = ({ onPress }) => (
  <Pressable onPress={onPress} hitSlop={12} testID="header-back-button">
    <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
  </Pressable>
);

const CartTabIcon: React.FC<{ focused: boolean; color: string; size: number }> = ({
  focused,
  color,
  size,
}) => {
  const totalItems = useCartStore((state) => state.getTotalItems());

  return (
    <View>
      <Ionicons
        name={focused ? TAB_ICON_NAMES.Cart.active : TAB_ICON_NAMES.Cart.inactive}
        size={size}
        color={color}
      />
      {totalItems > 0 && (
        <View style={styles.badge} testID="cart-tab-badge">
          <Text style={styles.badgeText}>{totalItems}</Text>
        </View>
      )}
    </View>
  );
};

const MainTabs: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarIcon: ({ focused, color, size }) =>
          route.name === 'Cart' ? (
            <CartTabIcon focused={focused} color={color} size={size} />
          ) : (
            <Ionicons
              name={
                focused
                  ? TAB_ICON_NAMES[route.name].active
                  : TAB_ICON_NAMES[route.name].inactive
              }
              size={size}
              color={color}
            />
          ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Library" component={LibraryScreen} />
    </Tab.Navigator>
  );
};

export default function App() {
  const [fontsLoaded] = useFonts({
    PlayfairDisplay_600SemiBold,
    PlayfairDisplay_700Bold,
  });
  const navigationRef = useNavigationContainerRef<RootStackParamList>();

  if (!fontsLoaded) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer ref={navigationRef}>
        <StatusBar style="light" />
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.textPrimary,
            headerTitleStyle: { fontFamily: fonts.serifSemiBold },
            headerShadowVisible: false,
            contentStyle: { backgroundColor: colors.background },
          }}
        >
          <Stack.Screen
            name="MainTabs"
            component={MainTabs}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="BookDetails"
            component={BookDetailsScreen}
            options={({ navigation }) => ({
              title: 'Book Details',
              headerLeft: () => (
                <BackButton onPress={() => navigation.goBack()} />
              ),
            })}
          />
          <Stack.Screen
            name="Checkout"
            component={CheckoutScreen}
            options={({ navigation }) => ({
              title: 'Checkout',
              headerLeft: () => (
                <BackButton onPress={() => navigation.goBack()} />
              ),
            })}
          />
        </Stack.Navigator>
      </NavigationContainer>

      {/* Rendered once at the true window root (not inside any screen) so
          its absolute positioning is always in real screen coordinates. */}
      <FloatingCartButton
        ref={registerFabRef}
        onPress={() => navigationRef.navigate('MainTabs', { screen: 'Cart' })}
      />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  tabBar: {
    backgroundColor: colors.card,
    borderTopColor: colors.cardBorder,
    borderTopWidth: 1,
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -8,
    backgroundColor: colors.error,
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    color: colors.textPrimary,
    fontSize: 10,
    fontWeight: '700',
  },
});
