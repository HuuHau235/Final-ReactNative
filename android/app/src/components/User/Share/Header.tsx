import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BottomTabParamList } from '../../AppTabs';
import { UserContext } from '../Cart/UserContext';

const Header = () => {
  const { currentUser } = useContext(UserContext);
  const navigation = useNavigation<NativeStackNavigationProp<BottomTabParamList>>();

  const goToCart = () => navigation.getParent()?.navigate('Cart');

  return (
    <View style={styles.header}>
      <View style={styles.userContainer}>
        {currentUser ? (
          <>
            <Text style={styles.userInfo}>
              Xin chào, {currentUser.username} ({currentUser.role})
            </Text>
            <Text style={styles.welcomeText}>
              Chào mừng đến với cửa hàng thời trang Hữu Hậu!
            </Text>
          </>
        ) : (
          <Text style={styles.userInfo}>Bạn chưa đăng nhập</Text>
        )}
      </View>

      <View style={styles.rightContainer}>
        <TouchableOpacity onPress={goToCart} style={styles.cartButton}>
          <Text style={{ color: 'white', fontSize: 16, fontWeight: 'bold' }}>🛒</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.getParent()?.navigate('Profile')}>
          <Image
            source={
              currentUser?.avatar
                ? { uri: currentUser.avatar }
                : require('../../images/hinh2.jpg')
            }
            style={styles.profileIcon}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingVertical: 8, paddingHorizontal: 16, backgroundColor: '#1c8f8fff',
    shadowColor: '#000', shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2, shadowRadius: 4, elevation: 4,
  },
  userContainer: { flex: 1, marginRight: 10 },
  rightContainer: { flexDirection: 'row', alignItems: 'center' },
  userInfo: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  welcomeText: { color: 'white', fontSize: 14, marginTop: 2 },
  cartButton: { marginRight: 10 },
  profileIcon: { width: 32, height: 32, borderRadius: 16, marginLeft: 10 },
});

export default Header;
