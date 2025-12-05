import React, { useContext, useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Alert, Pressable } from 'react-native';
import { CartContext } from './CartContext';
import { UserContext } from './UserContext';
import CartItem from './CartItem';

const CartScreen = ({ route, navigation }: any) => {
  const { product, isBuyNow, quantity = 1 } = route.params || {};
  const [buyNowQty, setBuyNowQty] = useState(quantity);

  const { cartItems, addToCart, removeFromCart, increaseQuantity, decreaseQuantity } =
    useContext(CartContext);
  const { currentUser } = useContext(UserContext);

  useEffect(() => {
    if (!isBuyNow && product) {
      if (!currentUser) {
        Alert.alert("❌ Bạn cần đăng nhập");
        return;
      }
      addToCart(product, currentUser, 1);
    }
  }, [product, currentUser]);

  const handleOrder = () => {
    if (!currentUser) {
      Alert.alert("❌ Bạn cần đăng nhập");
      return;
    }

    let itemsToOrder = [];

    if (isBuyNow) {
      itemsToOrder = [{ productId: product.id, quantity: buyNowQty, price: product.price }];
    } else {
      itemsToOrder = cartItems.map(item => ({
        productId: item.product.id,
        quantity: item.quantity,
        price: item.product.price,
      }));
    }

    navigation.navigate("CheckoutScreen", {
      itemsToOrder,
      isBuyNow,
      product,
      quantity: buyNowQty,
    });
  };

  if (isBuyNow && product) {
    const total = product.price * buyNowQty;
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Mua ngay</Text>

        <CartItem
          item={{ product, quantity: buyNowQty }}
          onIncrease={() => setBuyNowQty(buyNowQty + 1)}
          onDecrease={() => buyNowQty > 1 && setBuyNowQty(buyNowQty - 1)}
          onRemove={() => navigation.goBack()}
        />

        <Text style={styles.total}>Tổng: {total.toLocaleString()} VND</Text>

        <Pressable style={styles.orderButton} onPress={handleOrder}>
          <Text style={styles.orderText}>Thanh toán ngay</Text>
        </Pressable>
      </View>
    );
  }

  const total = cartItems.reduce((s, i) => s + i.product.price * i.quantity, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Giỏ hàng</Text>

      <FlatList
        data={cartItems}
        keyExtractor={i => i.product.id.toString()}
        ListEmptyComponent={<Text>Giỏ hàng trống</Text>}
        renderItem={({ item }) => (
          <CartItem
            item={item}
            onIncrease={() => increaseQuantity(item.product.id)}
            onDecrease={() => decreaseQuantity(item.product.id)}
            onRemove={() => removeFromCart(item.product.id)}
          />
        )}
      />

      <Text style={styles.total}>Tổng: {total.toLocaleString()} VND</Text>

      <Pressable style={styles.orderButton} onPress={handleOrder}>
        <Text style={styles.orderText}>Đặt hàng</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  total: { fontSize: 18, fontWeight: 'bold', marginVertical: 10 },
  orderButton: {
    backgroundColor: '#259fc1',
    padding: 14,
    borderRadius: 10,
    marginTop: 10,
  },
  orderText: { color: '#fff', fontSize: 18, textAlign: 'center' },
});

export default CartScreen;
