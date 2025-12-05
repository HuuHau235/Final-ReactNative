import React, { useEffect, useState, useContext } from 'react';
import { 
  View, 
  Text, 
  Image, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Dimensions, 
  Alert 
} from 'react-native';

import { Product, Category, fetchCategories } from '../../database';
import CategorySelector from '../CategoryUser/CategorySelector';
import { UserContext } from '../Cart/UserContext';
import { CartContext } from '../Cart/CartContext';

const { width } = Dimensions.get('window');

const ProductDetailScreen = ({ route, navigation }: any) => {
  const { product } = route.params;
  const { currentUser } = useContext(UserContext);
  const { addToCart } = useContext(CartContext);

  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(product.categoryId);
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    const loadCategories = async () => {
      const cats = await fetchCategories();
      setCategories(cats);
    };
    loadCategories();
  }, []);

  const getImageSource = (img: string) => {
    if (img.startsWith('file://')) return { uri: img };
    switch (img) {
      case 'hinh1.jpg': return require('../../images/hinh1.jpg');
      case 'hinh2.jpg': return require('../../images/hinh2.jpg');
      default: return require('../../images/hinh1.jpg');
    }
  };

  const handleSelectCategory = (id: number) => {
    setSelectedCategoryId(id);
    navigation.navigate('ProductsByCategory', { categoryId: id });
  };

  const increaseQuantity = () => setQuantity(prev => prev + 1);
  const decreaseQuantity = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = () => {
    if (!currentUser) {
      Alert.alert('❌ Bạn cần đăng nhập');
      return;
    }
    addToCart(product, currentUser, quantity);
    navigation.navigate("Cart");
  };

  return (
    <ScrollView contentContainerStyle={styles.container}> 

      {/* PRODUCT INFO */}
      <View style={styles.productSection}>
        
        <Image 
          source={getImageSource(product.img)} 
          style={styles.image} 
        />

        <View style={styles.infoContainer}>
          
          <View>
            <Text style={styles.name}>{product.name}</Text>
          </View>

          <View>
            <Text style={styles.price}>{product.price.toLocaleString()} đ</Text>
          </View>

          <View style={styles.quantityContainer}>
            <TouchableOpacity onPress={decreaseQuantity} style={styles.quantityButton}>
              <Text style={styles.quantityText}>-</Text>
            </TouchableOpacity>

            <Text style={styles.quantityNumber}>{quantity}</Text>

            <TouchableOpacity onPress={increaseQuantity} style={styles.quantityButton}>
              <Text style={styles.quantityText}>+</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.addToCartButton} onPress={handleAddToCart}>
            <Text style={styles.addToCartText}>Thêm giỏ hàng</Text>
          </TouchableOpacity>

        </View>
      </View>

      {/* CATEGORY */}
      <Text style={styles.label}>Xem các sản phẩm khác:</Text>

      <CategorySelector
        categories={categories}
        selectedId={selectedCategoryId}
        onSelect={handleSelectCategory}
      />

    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#F9FAFB', height: '100%' },

  productSection: { 
    flexDirection: 'row', 
    marginBottom: 20, 
    backgroundColor: '#FFF', 
    borderRadius: 15, 
    padding: 10, 
    elevation: 4 
  },

  image: { 
    width: width * 0.4, 
    height: width * 0.4, 
    borderRadius: 10, 
    resizeMode: 'cover', 
    backgroundColor: '#E5E7EB' 
  },

  infoContainer: { 
    flex: 1, 
    marginLeft: 16, 
    justifyContent: 'space-between' 
  },

  name: { fontSize: 20, fontWeight: '700', color: '#111827', marginBottom: 8 },
  price: { fontSize: 18, fontWeight: '600', color: '#EF4444', marginBottom: 16 },

  quantityContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },

  quantityButton: { 
    width: 40, 
    height: 40, 
    borderRadius: 8, 
    backgroundColor: '#E5E7EB', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },

  quantityText: { fontSize: 20, fontWeight: '600' },
  quantityNumber: { fontSize: 18, fontWeight: '600', marginHorizontal: 12 },

  addToCartButton: { 
    backgroundColor: '#188b91ff', 
    paddingVertical: 12, 
    borderRadius: 10, 
    alignItems: 'center' 
  },

  addToCartText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },

  label: { 
    fontSize: 18, 
    fontWeight: '600', 
    color: '#1F2937', 
    marginBottom: 10 
  },
});

export default ProductDetailScreen;
