import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, FONTS } from '../constants/theme';

// Auth Screens
import SplashScreen from '../screens/Auth/SplashScreen';
import WelcomeScreen from '../screens/Auth/WelcomeScreen';
import LoginScreen from '../screens/Auth/LoginScreen';
import CreateAccountScreen from '../screens/Auth/CreateAccountScreen';
import SignUpScreen from '../screens/Auth/SignUpScreen';
import VerificationScreen from '../screens/Auth/VerificationScreen';

// Main Screens
import HomeScreen from '../screens/Home/HomeScreen';
import SearchScreen from '../screens/Search/SearchScreen';
import OrdersScreen from '../screens/Orders/OrdersScreen';
import AccountScreen from '../screens/Account/AccountScreen';

// Detail Screens
import RestaurantDetailScreen from '../screens/Restaurant/RestaurantDetailScreen';
import ProductCustomizationScreen from '../screens/Restaurant/ProductCustomizationScreen';
import ProductGridScreen from '../screens/Restaurant/ProductGridScreen';

// Cart & Checkout
import CartScreen from '../screens/Cart/CartScreen';
import CheckoutScreen from '../screens/Cart/CheckoutScreen';

// Orders
import OrderTrackingScreen from '../screens/Orders/OrderTrackingScreen';
import FeedbackScreen from '../screens/Orders/FeedbackScreen';

// Address
import AddressSearchScreen from '../screens/Address/AddressSearchScreen';
import AddressConfirmScreen from '../screens/Address/AddressConfirmScreen';
import LocationPickerScreen from '../screens/Address/LocationPickerScreen';

// Account
import YourAccountScreen from '../screens/Account/YourAccountScreen';
import GiftCardScreen from '../screens/Account/GiftCardScreen';
import DeleteAccountScreen from '../screens/Account/DeleteAccountScreen';

import { useStore } from '../store/useStore';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeTabs() {
  const cartItems = useStore((state) => state.cartItems);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'home-outline';

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Search') {
            iconName = focused ? 'search' : 'search-outline';
          } else if (route.name === 'Orders') {
            iconName = focused ? 'receipt' : 'receipt-outline';
          } else if (route.name === 'MySkip') {
            iconName = focused ? 'person-circle' : 'person-circle-outline';
          }

          return (
            <View>
              <Ionicons name={iconName} size={size} color={color} />
              {route.name === 'Home' && cartCount > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{cartCount}</Text>
                </View>
              )}
            </View>
          );
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.grayDark,
        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopColor: COLORS.border,
          borderTopWidth: 1,
          paddingBottom: 8,
          paddingTop: 8,
          height: 85,
        },
        tabBarLabelStyle: {
          fontSize: FONTS.sizes.xs,
          fontWeight: '600',
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen
        name="Orders"
        component={OrdersScreen}
        options={{ tabBarLabel: 'Orders' }}
      />
      <Tab.Screen
        name="MySkip"
        component={AccountScreen}
        options={{ tabBarLabel: 'My Skip' }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{ headerShown: false }}
        initialRouteName="Splash"
      >
        {/* Auth Flow */}
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ presentation: 'modal' }}
        />
        <Stack.Screen
          name="CreateAccount"
          component={CreateAccountScreen}
          options={{ presentation: 'modal' }}
        />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="Verification" component={VerificationScreen} />

        {/* Main App */}
        <Stack.Screen name="MainTabs" component={HomeTabs} />

        {/* Restaurant & Menu */}
        <Stack.Screen name="RestaurantDetail" component={RestaurantDetailScreen} />
        <Stack.Screen name="ProductGrid" component={ProductGridScreen} />
        <Stack.Screen
          name="ProductCustomization"
          component={ProductCustomizationScreen}
          options={{ presentation: 'modal' }}
        />

        {/* Cart & Checkout */}
        <Stack.Screen name="Cart" component={CartScreen} />
        <Stack.Screen name="Checkout" component={CheckoutScreen} />

        {/* Order Tracking */}
        <Stack.Screen
          name="OrderTracking"
          component={OrderTrackingScreen}
          options={{ presentation: 'fullScreenModal' }}
        />
        <Stack.Screen
          name="Feedback"
          component={FeedbackScreen}
          options={{ presentation: 'modal' }}
        />

        {/* Address */}
        <Stack.Screen
          name="AddressSearch"
          component={AddressSearchScreen}
          options={{ presentation: 'modal' }}
        />
        <Stack.Screen name="AddressConfirm" component={AddressConfirmScreen} />
        <Stack.Screen name="LocationPicker" component={LocationPickerScreen} />

        {/* Account */}
        <Stack.Screen name="YourAccount" component={YourAccountScreen} />
        <Stack.Screen name="GiftCard" component={GiftCardScreen} />
        <Stack.Screen name="DeleteAccount" component={DeleteAccountScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    right: -8,
    top: -4,
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
});
