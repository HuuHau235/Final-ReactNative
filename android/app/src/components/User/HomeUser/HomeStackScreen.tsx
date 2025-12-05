import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './HomeScreen';
import ProductDetailScreen from '../ProductUser/ProductDetailScreen';
import ProductsByCategoryScreen from '../ProductUser/ProductsByCategoryScreen';
import Sanpham3Sqlite from '../ProductUser/Sanpham3Sqlite';
import AboutScreen from './AboutScreen';
import CartScreen from '../Cart/CartScreen';
import { HomeStackParamList } from '../../types';
import ProfileScreen from '../Profile/ProfileScreen';
import CheckoutScreen from '../Cart/CheckoutScreen';


const Stack = createNativeStackNavigator<HomeStackParamList>();


const HomeStackScreen = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeTab" component={HomeScreen} />
      <Stack.Screen name="Details" component={ProductDetailScreen} />
      <Stack.Screen name="ProductsByCategory" component={ProductsByCategoryScreen} />
      <Stack.Screen name="Cart" component={CartScreen} />
      <Stack.Screen name="About" component={AboutScreen} />
      <Stack.Screen name="Sanpham3Sqlite" component={Sanpham3Sqlite} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="CheckoutScreen" component={CheckoutScreen} />

    </Stack.Navigator>
  );
};


export default HomeStackScreen;



