import React, { useContext } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginSqlite from '../dbSqlite/LoginSqlite';
import SignupSqlite from '../dbSqlite/SignupSqlite';
import AdminStackScreen from './AdminHome/AdminStack';
import AppTabs from '../AppTabs';
import { UserContext } from '../User/Cart/UserContext';
import AppTabsAdmin from './AdminHome/AppTabsAdmin';

export type RootStackParamList = {
  Login: undefined;
  SignupSqlite: undefined;
  AdminStack: undefined;
  AppTabs: undefined;
};

const RootStack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const { currentUser, loading } = useContext(UserContext);

  if (loading) return null;

  return (
    <RootStack.Navigator screenOptions={{ headerShown: false }}>
      {!currentUser ? (
        <>
          <RootStack.Screen name="Login" component={LoginSqlite} />
          <RootStack.Screen name="SignupSqlite" component={SignupSqlite} />
        </>
      ) : currentUser.role === 'admin' ? (
        <RootStack.Screen name="AdminStack" component={AppTabsAdmin} />
      ) : (
        <RootStack.Screen name="AppTabs" component={AppTabs} />
      )}
    </RootStack.Navigator>
  );
}