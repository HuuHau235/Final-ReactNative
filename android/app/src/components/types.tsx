import { ImageSourcePropType } from 'react-native';
import { User } from './database';


export interface Product1 {
  id: string;
  name: string;
  price: string;
  image: ImageSourcePropType;
}


export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  categoryId: number;
}


export type HomeStackParamList = {
  HomeTab: { user: User } | undefined;
  Accessory: undefined;
  Fashion: undefined;
  Categories: undefined;
  About: undefined;
  AdminDashboard: undefined;
  CategoryManagement: undefined;
  UserManagement: undefined;
  AddUser: undefined;
  EditUser: { userId: number };
  Sanpham3Sqlite: undefined;
  ProductManagement: { categoryId: number };
  ProductsByCategory: { categoryId: number };
  Cart: { product: Product1 } | undefined;
  Details: { product: Product1 };
  Profile: undefined;
  CheckoutScreen: undefined;
};



