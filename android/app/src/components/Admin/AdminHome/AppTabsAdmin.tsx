import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AdminHomeStackScreen from './AdminHomeStackScreen';
import HomeScreen from '../../User/HomeUser/HomeScreen';
import SignupSqlite from '../../dbSqlite/SignupSqlite';
import LoginSqlite from '../../dbSqlite/LoginSqlite';
import { Text } from 'react-native';


const Tab = createBottomTabNavigator();


export default function AppTabsAdmin() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen
        name="AdminHome"
        component={AdminHomeStackScreen} // stack chứa tất cả màn hình admin
        options={{
          title: 'Admin',
          tabBarIcon: ({ color, size }) => <Text style={{ fontSize: size, color }}>🏠</Text>,
        }}
      />
      <Tab.Screen
        name="UserHome"
        component={HomeScreen}
        options={{
          title: 'Home User',
          tabBarIcon: ({ color, size }) => <Text style={{ fontSize: size, color }}>🏠</Text>,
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
          title: 'Logout',
          tabBarIcon: ({ color, size }) => <Text style={{ fontSize: size, color }}>🔒</Text>,
        }}
      />
    </Tab.Navigator>
  );
}



