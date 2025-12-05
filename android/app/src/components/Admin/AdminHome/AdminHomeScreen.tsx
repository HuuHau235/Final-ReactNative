// AdminHomeScreen.tsx
import React, { useContext } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import Header from '../../User/Share/Header';
import AdminFooter from './AdminFooter';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AdminStackParamList } from './AdminStack';
import { useNavigation } from '@react-navigation/native';
import { UserContext } from '../../User/Cart/UserContext';


const AdminHomeScreen = () => {
  const { currentUser } = useContext(UserContext); // lấy user hiện tại
  const navigation = useNavigation<NativeStackNavigationProp<AdminStackParamList>>();


  return (
    <ScrollView style={styles.container}>
      <Header />


      <Text style={styles.headerTitle}>Admin Dashboard</Text>
      <Text style={styles.headerSub}>Xin chào {currentUser?.username || 'Admin'} 👋</Text>


      <View style={styles.cardContainer}>


        {/* Quản lý User */}
        <Pressable
          style={styles.card}
          onPress={() => navigation.navigate('UserManagement')}
        >
          <Text style={styles.icon}>👥</Text>
          <Text style={styles.cardTitle}>Người dùng</Text>
          <Text style={styles.cardDesc}>Quản lý tài khoản & phân quyền</Text>
        </Pressable>


        {/* Quản lý Loại sản phẩm */}
        <Pressable
          style={styles.card}
          onPress={() => navigation.navigate('CategoryManager')}
        >
          <Text style={styles.icon}>🗂️</Text>
          <Text style={styles.cardTitle}>Loại sản phẩm</Text>
          <Text style={styles.cardDesc}>Thêm, sửa, xoá loại sản phẩm</Text>
        </Pressable>


        {/* Quản lý Sản phẩm */}
        <Pressable
          style={styles.card}
          onPress={() => navigation.navigate('ProductManager')}
        >
          <Text style={styles.icon}>📦</Text>
          <Text style={styles.cardTitle}>Sản phẩm</Text>
          <Text style={styles.cardDesc}>Thêm, sửa, xoá sản phẩm</Text>
        </Pressable>


        {/* Quản lý Đơn hàng */}
        <Pressable
          style={styles.card}
          onPress={() => navigation.navigate('OrderManager')}
        >
          <Text style={styles.icon}>🛒</Text>
          <Text style={styles.cardTitle}>Đơn hàng</Text>
          <Text style={styles.cardDesc}>Theo dõi & xử lý đơn</Text>
        </Pressable>


      </View>


      <AdminFooter />
    </ScrollView>
  );
};


const styles = StyleSheet.create({
  container: { 
    flex: 1,
    backgroundColor: '#F8F9FC',
  },

  headerTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1E272E',
    marginTop: 20,
    paddingHorizontal: 20,
  },

  headerSub: {
    fontSize: 15,
    color: '#636E72',
    paddingHorizontal: 20,
    marginBottom: 20,
  },

  cardContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },

  card: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 15,
    marginBottom: 18,
    
    // Bóng đẹp
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,

    // Hiệu ứng khi nhấn
    transform: [{ scale: 1 }],
  },

  icon: { 
    fontSize: 42,
    marginBottom: 8,
    textAlign: 'left'
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D3436',
    marginTop: 5,
  },

  cardDesc: {
    fontSize: 14,
    color: '#636E72',
    marginTop: 4,
    lineHeight: 20,
  },
});


export default AdminHomeScreen;



