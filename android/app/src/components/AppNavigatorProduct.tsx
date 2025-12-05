// import React from 'react';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import HomeScreen from './HomeScreen';
// import Sanpham3Sqlite from './Sanpham3Sqlite';
// import ProductDetailScreen from './ProductDetailScreen';
// import AboutScreen from './AboutScreen';
// import ProductsByCategoryScreen from './ProductsByCategoryScreen';
// import { Product } from './database';

// export type RootStackParamList = {
//   Home: undefined;
//   Sanpham3Sqlite: undefined;
//   About: undefined;
//   ProductDetail: { product: Product };
//   Details: { product: Product };
//   ProductsByCategory: { categoryId: number; categoryName?: string };
// };

// const Stack = createNativeStackNavigator<RootStackParamList>();

// export default function AppNavigatorProduct() {
//   return (
//     <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
//       <Stack.Screen name="Home" component={HomeScreen} />
//       <Stack.Screen name="About" component={AboutScreen} />
//       <Stack.Screen name="Sanpham3Sqlite" component={Sanpham3Sqlite} />
//       <Stack.Screen name="Details" component={ProductDetailScreen} />
//       <Stack.Screen name="ProductsByCategory" component={ProductsByCategoryScreen} />
//     </Stack.Navigator>
//   );
// }



import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './User/HomeUser/HomeScreen';
import Sanpham3Sqlite from './User/ProductUser/Sanpham3Sqlite';
import ProductDetailScreen from './User/ProductUser/ProductDetailScreen';
import AboutScreen from './User/HomeUser/AboutScreen';
import ProductsByCategoryScreen from './User/ProductUser/ProductsByCategoryScreen';
import { Product, User } from './database';
import CartScreen from './User/Cart/CartScreen';
import { Product1 } from './types';
import ProfileScreen from './User/Profile/ProfileScreen';


export type RootStackParamList = {
  HomeTab: { user: User } | undefined;
  AdminHomeTab: undefined;
  Sanpham3Sqlite: undefined;
  About: undefined;
  ProductDetail: { product: Product };
  Details: { product: Product };
  ProductsByCategory: { categoryId: number; categoryName?: string };
  RestoreAdmin: undefined;
  Cart: { product: Product } | undefined;
  Profile: undefined;
};


const Stack = createNativeStackNavigator<RootStackParamList>();


export default function AppNavigatorProduct() {
  return (
    <Stack.Navigator initialRouteName="HomeTab" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeTab" component={HomeScreen} />
      <Stack.Screen name="About" component={AboutScreen} />
      <Stack.Screen name="Sanpham3Sqlite" component={Sanpham3Sqlite} />
      <Stack.Screen name="Details" component={ProductDetailScreen} />
      <Stack.Screen name="ProductsByCategory" component={ProductsByCategoryScreen} />
      <Stack.Screen name="Cart" component={CartScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
    </Stack.Navigator>
  );
}

