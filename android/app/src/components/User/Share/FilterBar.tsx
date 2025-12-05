import React, { useState } from 'react';
import { View, TextInput, StyleSheet, ScrollView, Platform } from 'react-native';
import { Category } from '../../database';
import { Picker } from '@react-native-picker/picker';


type Props = {
  categories: Category[];
  onFilterChange: (filters: {
    search: string;
    categoryId: number | null;
    minPrice: number | null;
    maxPrice: number | null;
  }) => void;
};


const FilterBar = ({ categories, onFilterChange }: Props) => {
  const [search, setSearch] = useState('');
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [minPrice, setMinPrice] = useState<number | null>(null);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);


  const updateFilters = () => {
    onFilterChange({ search, categoryId, minPrice, maxPrice });
  };


  return (
    <ScrollView
      horizontal={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={styles.container}
      nestedScrollEnabled={true}
    >
      {/* Search input */}
      <TextInput
        placeholder="Tìm kiếm sản phẩm..."
        style={styles.input}
        value={search}
        onChangeText={(text) => {
          setSearch(text);
          updateFilters();
        }}
      />


      {/* Category Picker */}
      <View style={styles.pickerWrapper}>
        <Picker
          selectedValue={categoryId}
          onValueChange={(itemValue) => {
            setCategoryId(itemValue);
            updateFilters();
          }}
          style={styles.picker}
          itemStyle={Platform.OS === 'ios' ? { height: 36, textAlignVertical: 'center' } : undefined}
        >
          <Picker.Item label="Tất cả danh mục" value={null} />
          {categories.map((cat) => (
            <Picker.Item key={cat.id} label={cat.name} value={cat.id} />
          ))}
        </Picker>
      </View>


      {/* Price range */}
      <View style={styles.row}>
        <TextInput
          placeholder="Giá min"
          keyboardType="numeric"
          style={[styles.input, styles.smallInput]}
          onChangeText={(v) => {
            setMinPrice(Number(v) || null);
            updateFilters();
          }}
        />
        <TextInput
          placeholder="Giá max"
          keyboardType="numeric"
          style={[styles.input, styles.smallInput]}
          onChangeText={(v) => {
            setMaxPrice(Number(v) || null);
            updateFilters();
          }}
        />
      </View>
    </ScrollView>
  );
};


const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    padding: 5,
    backgroundColor: '#fff',
    borderRadius: 6,
  },
  input: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    backgroundColor: '#fff',
    marginBottom: 8,
    height: 36,
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 8,
    backgroundColor: '#fff',
    justifyContent: 'center',
    height: 36,
  },
  picker: {
    height: 36,
    width: '100%',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  smallInput: {
    width: '48%',
    paddingHorizontal: 8,
    paddingVertical: 6,
    fontSize: 14,
    height: 36,
  },
});


export default FilterBar;



