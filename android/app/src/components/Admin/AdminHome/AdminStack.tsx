import React, { useContext } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AppTabsAdmin from './AdminHomeStackScreen';
import UserManagementScreen from '../AdminUser/UserManagementScreen';
import ProductManagementScreen from '../Product/ProductManagementScreen';
import ProductAdminScreen from '../Product/ProductAdminScreen';
import AddProductScreen from '../Product/AddProductScreen';
import EditProductScreen from '../Product/EditProductScreen';
import AdminOrderScreen from '../Order/AdminOrderScreen';
import { UserContext } from '../../User/Cart/UserContext';
import CategoryManagementScreen from '../AdminCategory/CategoryManagementScreen';
import ProductDetailScreen from '../../User/ProductUser/ProductDetailScreen';
import { Product1 } from '../../types';
import CartScreen from '../../User/Cart/CartScreen';
import ProductsByCategoryScreen from '../../User/ProductUser/ProductsByCategoryScreen';
import HomeScreen from '../../User/HomeUser/HomeScreen';


export type AdminStackParamList = {
  AdminHome: undefined;
  UserManagement: undefined;
  ProductManager: undefined;
  ProductManagementScreen: undefined;
  AddProduct: undefined;
  EditProduct: { productId: number };
  OrderManager: undefined;
  CategoryManager: undefined;
  ProductsByCategory: { categoryId: number };
  Cart: { product: Product1 } | undefined;
  Details: { product: Product1 };
  UserHome: undefined;
};


const AdminStack = createNativeStackNavigator<AdminStackParamList>();


export default function AdminStackScreen() {
  const { currentUser } = useContext(UserContext); // ✅ lấy trực tiếp từ context


  return (
    <AdminStack.Navigator screenOptions={{ headerShown: false }}>
      <AdminStack.Screen name="AdminHome" component={AppTabsAdmin} />
      <AdminStack.Screen name="UserManagement" component={UserManagementScreen} />
      <AdminStack.Screen name="ProductManagementScreen">
        {props => <ProductManagementScreen {...props} currentUser={currentUser} />}
      </AdminStack.Screen>
      <AdminStack.Screen name="ProductManager">
        {props => <ProductAdminScreen {...props} currentUser={currentUser} />}
      </AdminStack.Screen>
      <AdminStack.Screen name="AddProduct">
        {props => <AddProductScreen {...props} currentUser={currentUser} />}
      </AdminStack.Screen>
      <AdminStack.Screen name="EditProduct">
        {props => <EditProductScreen {...props} currentUser={currentUser} />}
      </AdminStack.Screen>
      <AdminStack.Screen name="OrderManager">
        {props => <AdminOrderScreen {...props} currentUser={currentUser} />}
      </AdminStack.Screen>
      <AdminStack.Screen name="CategoryManager">
        {props => <CategoryManagementScreen {...props} currentUser={currentUser} />}
      </AdminStack.Screen>
      <AdminStack.Screen name="Details">
        {props => <ProductDetailScreen {...props} currentUser={currentUser} />}
      </AdminStack.Screen>
            <AdminStack.Screen name="ProductsByCategory">
        {props => <ProductsByCategoryScreen {...props} currentUser={currentUser} />}
      </AdminStack.Screen>
        <AdminStack.Screen name="Cart">
        {props => <CartScreen {...props} currentUser={currentUser} />}
      </AdminStack.Screen>
      <AdminStack.Screen
        name="UserHome"
        component={HomeScreen}
      />
      {/* <AdminStack.Screen
        name="CategoryManager"
        component={CategoryManagementScreen}
      /> */}
      {/* <AdminStack.Screen
        name="OrderManager"
        component={AdminOrderScreen}
      /> */}


    </AdminStack.Navigator>
  );
}



