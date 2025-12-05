import React, { useContext, useState } from "react";
import { View, Text, TextInput, StyleSheet, Pressable, Alert } from "react-native";
import { createOrder } from "../../database";
import { UserContext } from "./UserContext";

const CheckoutScreen = ({ route, navigation }: any) => {
  const { itemsToOrder } = route.params; 
  const { currentUser } = useContext(UserContext);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  // 👉 Tính tổng tiền đúng chuẩn
  const totalPrice = itemsToOrder.reduce(
    (sum: number, item: any) => sum + item.price * item.quantity,
    0
  );

  const confirmInfo = async () => {
    if (!name || !phone || !address) {
      Alert.alert("❌ Vui lòng nhập đầy đủ thông tin");
      return;
    }

    try {
      // 👉 Truyền đúng: userId, totalPrice, items
      const orderId = await createOrder(
        currentUser.id,
        totalPrice,
        itemsToOrder
      );

      Alert.alert("🎉 Thành công", "Đơn hàng đã được đặt!", [
        { text: "OK", onPress: () => navigation.navigate("OrderHistory") }
      ]);

    } catch (error) {
      console.log("❌ Lỗi:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Thông tin nhận hàng</Text>

      <TextInput
        style={styles.input}
        placeholder="Họ tên"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Số điện thoại"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />

      <TextInput
        style={styles.input}
        placeholder="Địa chỉ"
        value={address}
        onChangeText={setAddress}
      />

      <Pressable style={styles.button} onPress={confirmInfo}>
        <Text style={styles.buttonText}>Xác nhận đặt hàng</Text>
      </Pressable>
    </View>
  );
};

export default CheckoutScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  button: {
    backgroundColor: "black",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600"
  }
});
