import React, { useState, useEffect, useContext } from 'react';
import {
    View,
    Text,
    TextInput,
    Button,
    StyleSheet,
    Alert,
    FlatList,
    ScrollView,
    TouchableOpacity,
    Image
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { launchImageLibrary } from 'react-native-image-picker';
import { updateUser, User, getOrdersByUserId } from '../../database';
import { UserContext } from '../Cart/UserContext';

const ProfileScreen = ({ navigation }: any) => {
    const { currentUser, setCurrentUser } = useContext(UserContext);

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [avatar, setAvatar] = useState<string | null>(null);
    const [orders, setOrders] = useState<any[]>([]);
    const [selectedOrderId, setSelectedOrderId] = useState<number | null>(null);

    const toggleOrder = (id: number) => {
        setSelectedOrderId(prev => (prev === id ? null : id));
    };

    // Load user info & orders
    useEffect(() => {
        const loadUserInfo = async () => {
            try {
                const savedUser = await AsyncStorage.getItem('loggedInUser');
                if (!savedUser) return;

                const user: User = JSON.parse(savedUser);
                setUsername(user.username);
                setPassword(user.password);
                setAvatar(user.avatar ?? null);

                const list = await getOrdersByUserId(Number(user.id));
                setOrders(list);
            } catch (error) {
                console.error('❌ Lỗi load user:', error);
            }
        };
        loadUserInfo();
    }, []);

    // Chọn ảnh từ gallery
    const pickImage = async () => {
        const result = await launchImageLibrary({ mediaType: 'photo', quality: 1 });
        if (!result.didCancel && result.assets && result.assets[0].uri) {
            const uri = result.assets[0].uri;
            setAvatar(uri);
        }
    };

    // Lưu thông tin user
    const saveProfile = async () => {
        try {
            if (!currentUser) return;

            const updatedUser: User = {
                ...currentUser,
                username,
                password,
                avatar: avatar ?? undefined,
            };

            const ok = await updateUser(updatedUser);

            if (ok) {
                await AsyncStorage.setItem('loggedInUser', JSON.stringify(updatedUser));
                setCurrentUser(updatedUser); // 🔥 cập nhật Context, Header tự render avatar mới
                Alert.alert('Thành công', 'Thông tin người dùng đã được cập nhật!');
            } else {
                Alert.alert('Lỗi', 'Không thể cập nhật thông tin người dùng');
            }
        } catch (error) {
            Alert.alert('Lỗi', 'Không thể lưu thông tin!');
        }
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 20 }}>
            <Text style={styles.title}>Thông tin cá nhân</Text>

            {/* CARD THÔNG TIN USER */}
            <View style={styles.card}>
                <TouchableOpacity style={styles.avatarContainer} onPress={pickImage}>
                    {avatar ? (
                        <Image source={{ uri: avatar }} style={styles.avatar} />
                    ) : (
                        <View style={styles.avatarPlaceholder}>
                            <Text style={{ color: '#666' }}>Chọn ảnh</Text>
                        </View>
                    )}
                </TouchableOpacity>

                <Text style={styles.label}>Username:</Text>
                <TextInput style={styles.input} value={username} onChangeText={setUsername} />

                <Text style={styles.label}>Password:</Text>
                <TextInput
                    style={styles.input}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />

                <Button title="Lưu thông tin" onPress={saveProfile} />
            </View>

            {/* LỊCH SỬ MUA HÀNG */}
            <Text style={[styles.title, { marginTop: 20 }]}>Lịch sử mua hàng</Text>

            {orders.length === 0 ? (
                <Text style={styles.empty}>Chưa có đơn hàng</Text>
            ) : (
                <FlatList
                    data={orders}
                    scrollEnabled={false}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => {
                        const isOpen = selectedOrderId === item.id;
                        return (
                            <View style={styles.orderCard}>
                                <TouchableOpacity
                                    style={styles.orderHeader}
                                    onPress={() => toggleOrder(item.id)}
                                >
                                    <Text style={styles.orderTitle}>Đơn hàng #{item.id}</Text>
                                    <Text style={styles.arrow}>{isOpen ? "▲" : "▼"}</Text>
                                </TouchableOpacity>

                                <Text>
                                    Ngày:{' '}
                                    {item.createdAt
                                        ? new Date(item.createdAt).toLocaleDateString('vi-VN')
                                        : 'N/A'}
                                </Text>

                                <Text style={styles.total}>
                                    Tổng tiền:{' '}
                                    {item.totalPrice ? Number(item.totalPrice).toLocaleString() : 0}đ
                                </Text>

                                {isOpen && (
                                    <Text style={styles.status}>Trạng thái: {item.status}</Text>
                                )}
                            </View>
                        );
                    }}
                />
            )}
        </ScrollView>
    );
};

export default ProfileScreen;

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#f8f9fa' },
    title: { fontSize: 24, fontWeight: 'bold', color: '#333', marginBottom: 15 },
    card: { padding: 15, borderRadius: 12, backgroundColor: '#fff', elevation: 4 },
    avatarContainer: { alignItems: 'center', marginBottom: 15 },
    avatar: { width: 100, height: 100, borderRadius: 50, borderWidth: 2, borderColor: '#FF69B4' },
    avatarPlaceholder: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 2,
        borderColor: '#ddd',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#eee',
    },
    label: { fontSize: 16, marginBottom: 5, fontWeight: '600' },
    input: { borderWidth: 1, borderColor: '#FF69B4', borderRadius: 6, paddingHorizontal: 10, height: 40, backgroundColor: '#fff', marginBottom: 15 },
    empty: { marginTop: 10, color: '#888', fontSize: 16, textAlign: 'center' },
    orderCard: { backgroundColor: '#fff', padding: 12, borderRadius: 10, borderWidth: 2, borderColor: '#FF69B4', marginTop: 10 },
    orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    arrow: { fontSize: 20, fontWeight: 'bold' },
    orderTitle: { fontSize: 18, fontWeight: '700', marginBottom: 5 },
    total: { fontSize: 16, color: '#28a745', marginTop: 5 },
    status: { marginTop: 10, fontWeight: 'bold', color: '#FF1493' },
});
