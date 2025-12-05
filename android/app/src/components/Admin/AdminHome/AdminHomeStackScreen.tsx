// AdminHomeStackScreen.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AdminHomeScreen from './AdminHomeScreen';
import UserManagementScreen from '../AdminUser/UserManagementScreen';
import ProductManagementScreen from '../Product/ProductManagementScreen';
import ProductAdminScreen from '../Product/ProductAdminScreen';
import AddProductScreen from '../Product/AddProductScreen';
import EditProductScreen from '../Product/EditProductScreen';
import AdminOrderScreen from '../Order/AdminOrderScreen';
import CategoryManagementScreen from '../AdminCategory/CategoryManagementScreen';
import ProductDetailScreen from '../../User/ProductUser/ProductDetailScreen';
import CartScreen from '../../User/Cart/CartScreen';
import ProductsByCategoryScreen from '../../User/ProductUser/ProductsByCategoryScreen';
import { useContext } from 'react';
import { UserContext } from '../../User/Cart/UserContext';


const Stack = createNativeStackNavigator();


export default function AdminHomeStackScreen() {
  const { currentUser } = useContext(UserContext);


  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="AdminHomeMain" component={AdminHomeScreen} />
      <Stack.Screen name="UserManagement" component={UserManagementScreen} />
      <Stack.Screen name="ProductManagementScreen">
        {props => <ProductManagementScreen {...props} currentUser={currentUser} />}
      </Stack.Screen>
      <Stack.Screen name="ProductManager">
        {props => <ProductAdminScreen {...props} currentUser={currentUser} />}
      </Stack.Screen>
      <Stack.Screen name="AddProduct">
        {props => <AddProductScreen {...props} currentUser={currentUser} />}
      </Stack.Screen>
      <Stack.Screen name="EditProduct">
        {props => <EditProductScreen {...props} currentUser={currentUser} />}
      </Stack.Screen>
      <Stack.Screen name="OrderManager">
        {props => <AdminOrderScreen {...props} currentUser={currentUser} />}
      </Stack.Screen>
      <Stack.Screen name="CategoryManager">
        {props => <CategoryManagementScreen {...props} currentUser={currentUser} />}
      </Stack.Screen>
      <Stack.Screen name="Details">
        {props => <ProductDetailScreen {...props} currentUser={currentUser} />}
      </Stack.Screen>
      <Stack.Screen name="ProductsByCategory">
        {props => <ProductsByCategoryScreen {...props} currentUser={currentUser} />}
      </Stack.Screen>
      <Stack.Screen name="Cart">
        {props => <CartScreen {...props} currentUser={currentUser} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}


 
