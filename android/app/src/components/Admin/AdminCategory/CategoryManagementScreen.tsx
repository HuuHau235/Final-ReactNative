import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TextInput,
  Pressable,
  Alert,
  TouchableOpacity,
  Image,
  Modal,
  Button,
} from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import {
  fetchCategories,
  addCategory,
  updateCategory,
  deleteCategory,
  Category,
  User,
} from '../../database';

type Props = { currentUser: User; navigation: any };

const DEFAULT_IMAGE = require('../../images/hinh2.jpg');

const CategoryManagementScreen = ({ currentUser, navigation }: Props) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [newName, setNewName] = useState('');
  const [newImage, setNewImage] = useState<string | null>(null);

  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [editName, setEditName] = useState('');
  const [editImage, setEditImage] = useState<string | null>(null);

  const loadCategories = async () => {
    const cats = await fetchCategories();
    setCategories(cats);
  };

  useEffect(() => {
    loadCategories();
  }, []);

  // Chọn ảnh
  const pickImage = async (callback: (uri: string) => void) => {
    const result = await launchImageLibrary({ mediaType: 'photo', quality: 1 });
    if (!result.didCancel && result.assets && result.assets[0].uri) {
      callback(result.assets[0].uri);
    }
  };

  const handleAdd = async () => {
    if (!newName.trim()) {
      Alert.alert('Vui lòng nhập tên loại sản phẩm!');
      return;
    }
    const success = await addCategory(currentUser, { name: newName, image: newImage ?? undefined });
    if (success) {
      setNewName('');
      setNewImage(null);
      loadCategories();
    }
  };

  const handleDelete = (id: number) => {
    Alert.alert('Xác nhận', 'Bạn có chắc muốn xóa loại sản phẩm này?', [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xóa',
        style: 'destructive',
        onPress: async () => {
          const success = await deleteCategory(currentUser, id);
          if (success) loadCategories();
        },
      },
    ]);
  };

  // Mở modal chỉnh sửa
  const handleEdit = (item: Category) => {
    setEditingCategory(item);
    setEditName(item.name);
    setEditImage(item.image ?? null);
    setEditModalVisible(true);
  };

  const saveEdit = async () => {
    if (!editingCategory || !editName.trim()) return;
    const success = await updateCategory(currentUser, {
      ...editingCategory,
      name: editName,
      image: editImage ?? undefined,
    });
    if (success) {
      setEditModalVisible(false);
      setEditingCategory(null);
      setEditName('');
      setEditImage(null);
      loadCategories();
    }
  };

  const handleAddProductToCategory = (category: Category) => {
    navigation.navigate('AddProduct', { currentUser, category });
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>⟵</Text>
        </Pressable>
        <Text style={styles.title}>Quản lý loại sản phẩm</Text>
      </View>

      {/* Thêm category */}
      <View style={styles.addContainer}>
        <TextInput
          placeholder="Tên loại sản phẩm mới..."
          value={newName}
          onChangeText={setNewName}
          style={styles.input}
        />

        <TouchableOpacity style={styles.imagePicker} onPress={() => pickImage(setNewImage)}>
          {newImage ? (
            <Image source={{ uri: newImage }} style={styles.imagePreview} />
          ) : (
            <Text style={{ color: '#666' }}>Chọn ảnh</Text>
          )}
        </TouchableOpacity>

        <Pressable onPress={handleAdd} style={styles.addBtn}>
          <Text style={styles.addBtnText}>Thêm</Text>
        </Pressable>
      </View>

      {/* Danh sách category */}
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => (
          <View style={[styles.card, index % 2 === 0 ? styles.cardEven : styles.cardOdd]}>
            <TouchableOpacity style={styles.categoryInfo} onPress={() => handleEdit(item)}>
              <Image
                source={item.image ? { uri: item.image } : DEFAULT_IMAGE}
                style={styles.categoryImage}
              />
              <Text style={styles.categoryName}>{item.name}</Text>
            </TouchableOpacity>

            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={[styles.btn, { backgroundColor: '#3498db' }]}
                onPress={() => handleAddProductToCategory(item)}
              >
                <Text style={styles.btnText}>+ SP</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.btn, { backgroundColor: '#e74c3c' }]}
                onPress={() => handleDelete(item.id)}
              >
                <Text style={styles.btnText}>🗑️</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* Modal chỉnh sửa */}
      <Modal visible={editModalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Chỉnh sửa loại sản phẩm</Text>

            <TextInput
              value={editName}
              onChangeText={setEditName}
              style={styles.inputs}
              placeholder="Tên loại sản phẩm"
            />

            <TouchableOpacity style={styles.imagePicker} onPress={() => pickImage(setEditImage)}>
              {editImage ? (
                <Image source={{ uri: editImage }} style={styles.imagePreview} />
              ) : (
                <Text style={{ color: '#666' }}>Chọn ảnh</Text>
              )}
            </TouchableOpacity>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
              <Button title="Hủy" color="#888" onPress={() => setEditModalVisible(false)} />
              <Button title="Lưu" onPress={saveEdit} />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8f9fa' },

  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  backBtn: { padding: 8, backgroundColor: '#ff6347', borderRadius: 6, marginRight: 12 },
  backText: { color: 'white', fontWeight: 'bold', fontSize: 18 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#333' },

  addContainer: { flexDirection: 'row', marginBottom: 16, alignItems: 'center' },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#fff',
    marginRight: 8,
  },
  inputs: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  imagePicker: {
    width: 50,
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
    backgroundColor: '#fff',
  },
  imagePreview: { width: 50, height: 50, borderRadius: 8 },
  addBtn: { backgroundColor: '#2ecc71', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 10 },
  addBtnText: { color: 'white', fontWeight: 'bold', fontSize: 16 },

  card: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 10, marginBottom: 10, elevation: 2 },
  cardEven: { backgroundColor: '#fff' },
  cardOdd: { backgroundColor: '#f1f3f6' },

  categoryInfo: { flex: 2, flexDirection: 'row', alignItems: 'center' },
  categoryImage: { width: 50, height: 50, borderRadius: 8, marginRight: 10 },
  categoryName: { fontSize: 16, color: '#2c3e50', fontWeight: '600' },

  actionButtons: { flexDirection: 'row' },
  btn: { marginLeft: 5, paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6, justifyContent: 'center', alignItems: 'center' },
  btnText: { color: 'white', fontWeight: 'bold' },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: '80%', backgroundColor: '#fff', padding: 16, borderRadius: 12 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
});

export default CategoryManagementScreen;
