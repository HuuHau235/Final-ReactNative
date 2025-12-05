// LoginSqlite.tsx
import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { getUserByCredentials } from '../database';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../Admin/RootNavigator';
import { UserContext } from '../User/Cart/UserContext';


const LoginSqlite = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');


  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { setCurrentUser } = useContext(UserContext); // ✅ lấy setCurrentUser


  const handleLogin = async () => {
    if (!username || !password) return Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ thông tin!');


    const user = await getUserByCredentials(username, password);
    if (user) {
      await AsyncStorage.setItem('loggedInUser', JSON.stringify(user));
      setCurrentUser(user); // ✅ cập nhật context


      navigation.reset({
        index: 0,
        routes: [{ name: user.role === 'admin' ? 'AdminStack' : 'AppTabs' }],
      });


    } else {
      Alert.alert('Lỗi', 'Tên đăng nhập hoặc mật khẩu không đúng!');
    }
  };


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đăng Nhập</Text>
      <TextInput
        placeholder="Tên đăng nhập"
        style={styles.input}
        onChangeText={setUsername}
        value={username}
      />
      <TextInput
        placeholder="Mật khẩu"
        style={styles.input}
        secureTextEntry
        onChangeText={setPassword}
        value={password}
      />


      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Đăng Nhập</Text>
      </TouchableOpacity>


      <TouchableOpacity onPress={() => navigation.navigate('SignupSqlite')}>
        <Text style={styles.switchText}>Chưa có tài khoản? Đăng ký ngay</Text>
      </TouchableOpacity>
    </View>
  );
};


const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 25, backgroundColor: '#82e9f1ff' },
  title: { fontSize: 28, fontWeight: '700', color: '#9f9610', marginBottom: 30 },
  input: {
    width: '100%',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#fbcd40ff',
    borderRadius: 12,
    marginBottom: 15,
    backgroundColor: '#ffffff',
    fontSize: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  button: {
    width: '100%',
    backgroundColor: '#1d6ceaff',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#1ec3d5ff',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 5,
    elevation: 3,
  },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  switchText: { marginTop: 20, color: '#86e9f6ff', fontSize: 14, textDecorationLine: 'underline' },
});


export default LoginSqlite;



