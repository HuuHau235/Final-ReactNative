import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Product1 } from '../../types';


type CartItemProps = {
  item: { product: Product1; quantity: number }; // sửa ở đây
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
};

export default function CartItem({ item, onIncrease, onDecrease, onRemove }: CartItemProps) {
  const getImageSource = (img: string) => {
    if (img.startsWith('file://')) return { uri: img };
    switch (img) {
      case 'hinh1.jpg': return require('../../images/hinh1.jpg');
      case 'hinh2.jpg': return require('../../images/hinh2.jpg');
      default: return require('../../images/hinh1.jpg');
    }
  };

  return (
    <View style={styles.container}>
      <Image source={getImageSource(item.product.img)} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.product.name}</Text>
        <Text style={styles.price}>{item.product.price.toLocaleString()} đ</Text>
        <View style={styles.quantityContainer}>
          <TouchableOpacity onPress={onDecrease} style={styles.btn}>
            <Text style={styles.btnText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.quantity}>{item.quantity}</Text>
          <TouchableOpacity onPress={onIncrease} style={styles.btn}>
            <Text style={styles.btnText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity onPress={onRemove} style={styles.removeBtn}>
        <Text style={{ color: 'white' }}>X</Text>
      </TouchableOpacity>
    </View>
  );
}



const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    marginVertical: 5,
    backgroundColor: '#fff',
    borderRadius: 10,
    elevation: 3,
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 8,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  name: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  price: { fontSize: 14, color: '#9f7d0eff', marginBottom: 4 },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  btn: {
    width: 30,
    height: 30,
    borderRadius: 5,
    backgroundColor: '#e7e5ebff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnText: { fontSize: 18, fontWeight: '600' },
  quantity: { marginHorizontal: 10, fontSize: 16 },
  removeBtn: {
    width: 25,
    height: 25,
    borderRadius: 5,
    backgroundColor: '#0b6fb6ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
 

