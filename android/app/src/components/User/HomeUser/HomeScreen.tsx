import React, { useState, useEffect, useCallback, useContext } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  Pressable,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { HomeStackParamList } from "../../types";
import { fetchProducts, Product } from "../../database";

// Components
import Header from "../Share/Header";
import FilterBar from "../Share/FilterBar";
import { UserContext } from "../Cart/UserContext";

const { width } = Dimensions.get("window");
const NUM_COLUMNS = 2;
const CARD_MARGIN = 12;
const CARD_WIDTH = (width - (NUM_COLUMNS + 1) * CARD_MARGIN) / NUM_COLUMNS;

type NavigationProp = NativeStackNavigationProp<HomeStackParamList>;

const HomeScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const { currentUser, loading } = useContext(UserContext);

  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  // ============================
  // LOAD DATA
  // ============================
  const loadProducts = async () => {
    const data = await fetchProducts();
    setProducts(data);
    setFilteredProducts(data);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadProducts();
    }, [])
  );

  // ============================
  // FILTER LOGIC
  // ============================
  const handleFilter = (filters: any) => {
    const { search, categoryId, minPrice, maxPrice } = filters;

    let result = [...products];

    if (search?.trim()) {
      const q = search.toLowerCase();
      result = result.filter((p) => p.name.toLowerCase().includes(q));
    }

    if (categoryId) result = result.filter((p) => p.categoryId === categoryId);
    if (minPrice) result = result.filter((p) => p.price >= minPrice);
    if (maxPrice) result = result.filter((p) => p.price <= maxPrice);

    setFilteredProducts(result);
  };

  // ============================
  // SAFE IMAGE HANDLER
  // ============================
  const getImageSource = (imgPath: string) => {
    if (!imgPath) return require("../../images/hinh1.jpg");

    if (imgPath.startsWith("file://") || imgPath.startsWith("http")) {
      return { uri: imgPath };
    }

    const localImages: any = {
      "hinh1.jpg": require("../../images/hinh1.jpg"),
      "hinh2.jpg": require("../../images/hinh2.jpg"),
      "Áo sơ mi.jpg": require("../../images/hinh1.jpg"),
      "Giày sneaker.jpg": require("../../images/hinh2.jpg"),
    };

    return localImages[imgPath] || require("../../images/hinh1.jpg");
  };

  // ============================
  // NAVIGATION
  // ============================
  const goToDetails = (product: Product) => {
    navigation.getParent()?.navigate("Details", { product });
  };

  const goToBuyNow = (product: Product) => {
    navigation.getParent()?.navigate("Cart", {
      product,
      quantity: 1,
      isBuyNow: true,
    });
  };

  const goToCart = (product: Product) => {
    navigation.getParent()?.navigate("Cart", { product });
  };

  // ============================
  // RENDER PRODUCT CARD
  // ============================
  const renderProduct = ({ item }: { item: Product }) => (
    <View style={styles.productCardContainer}>
      <View
        style={[
          styles.productCard,
          hoveredId === item.id && styles.productCardHovered,
        ]}
      >
        <Pressable
          onPress={() => goToDetails(item)}
          onPressIn={() => setHoveredId(item.id)}
          onPressOut={() => setHoveredId(null)}
        >
          <Image source={getImageSource(item.img)} style={styles.productImage} />

          <Text style={styles.productName} numberOfLines={2}>
            {item.name}
          </Text>

          <Text style={styles.productPrice}>
            {item.price.toLocaleString()} đ
          </Text>
        </Pressable>

        <Pressable
          style={[styles.buyButton, (!currentUser || loading) && { backgroundColor: "#ccc" }]}
          onPress={() => currentUser && goToBuyNow(item)}
          disabled={!currentUser || loading}
        >
          <Text style={styles.buyButtonText}>Mua Ngay</Text>
        </Pressable>
      </View>
    </View>
  );

  // ============================
  // UI
  // ============================
  return (
    <View style={styles.container}>
      <Image
        source={require("../../images/hinh1.jpg")}
        style={styles.banner}
      />

      <Header />

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderProduct}
        numColumns={NUM_COLUMNS}
        contentContainerStyle={styles.listContainer}
        ListHeaderComponent={
          <FilterBar
            categories={[
              { id: 1, name: "Thời trang nam" },
              { id: 2, name: "Giày dép" },
              { id: 3, name: "Đồng hồ" },
              { id: 4, name: "Túi xách" },
              { id: 5, name: "Balo" },
              { id: 6, name: "Mũ" },
              { id: 7, name: "Kính" },
              { id: 8, name: "Áo khoác" },
            ]}
            onFilterChange={handleFilter}
          />
        }
      />
    </View>
  );
};

export default HomeScreen;

// ============================
// STYLE
// ============================
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9FAFB" },
  banner: {
    width: "100%",
    height: 120,
    resizeMode: "cover",
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    marginBottom: 10,
  },
  listContainer: {
    paddingHorizontal: CARD_MARGIN,
    paddingBottom: 20,
  },
  productCardContainer: {
    margin: CARD_MARGIN / 2,
    alignItems: "center",
    width: CARD_WIDTH,
  },
  productCard: {
    width: CARD_WIDTH,
    backgroundColor: "#FFF",
    padding: 10,
    borderRadius: 15,
    alignItems: "center",
    elevation: 5,
  },
  productCardHovered: {
    elevation: 12,
    transform: [{ scale: 1.03 }],
  },
  productImage: {
    width: CARD_WIDTH - 40,
    height: 100,
    borderRadius: 15,
    marginBottom: 8,
  },
  productName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
    textAlign: "center",
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 12,
    fontWeight: "500",
    color: "#3d0404ff",
    textAlign: "center",
    marginBottom: 8,
  },
  buyButton: {
    backgroundColor: "#ff0000ff",
    paddingVertical: 5,
    borderRadius: 8,
    marginTop: 5,
    width: "100%",
    alignItems: "center",
  },
  buyButtonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 14,
  },
});
