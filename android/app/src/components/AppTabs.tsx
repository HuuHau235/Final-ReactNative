import React from 'react';
import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeStackScreen from './User/HomeUser/HomeStackScreen';
import Sanpham3Sqlite from './User/ProductUser/Sanpham3Sqlite';
import AboutScreen from './User/HomeUser/AboutScreen';
import SignupSqlite from './dbSqlite/SignupSqlite';
import LoginSqlite from './dbSqlite/LoginSqlite';

export type BottomTabParamList = {
  HomeTab: undefined;
  Sanpham3Sqlite: undefined;
  AboutUs: undefined;
  SignupSqlite: undefined;
  LoginSqlite: undefined;
};

const Tab = createBottomTabNavigator<BottomTabParamList>();

const AppTabs = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="HomeTab"
        component={HomeStackScreen}
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => <Text style={{ fontSize: size, color }}>🏠</Text>,
        }}
      />
      <Tab.Screen
        name="Sanpham3Sqlite"
        component={Sanpham3Sqlite}
        options={{
          title: 'Product',
          tabBarIcon: ({ color, size }) => <Text style={{ fontSize: size, color }}>🛒</Text>,
        }}
      />
      <Tab.Screen
        name="AboutUs"
        component={AboutScreen}
        options={{
          title: 'About',
          tabBarIcon: ({ color, size }) => <Text style={{ fontSize: size, color }}>ℹ️</Text>,
        }}
      />
      <Tab.Screen
        name="SignupSqlite"
        component={SignupSqlite}
        options={{
          title: 'Signup',
          tabBarIcon: ({ color, size }) => <Text style={{ fontSize: size, color }}>➕</Text>,
        }}
      />
      <Tab.Screen
        name="LoginSqlite"
        component={LoginSqlite}
        options={{
          title: 'Signin',
          tabBarIcon: ({ color, size }) => <Text style={{ fontSize: size, color }}>🔒</Text>,
        }}
      />
    </Tab.Navigator>
  );
};

export default AppTabs;