import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const categories = [
  { id: '1', name: 'Mobiles' },
  { id: '2', name: 'Fashion' },
  { id: '3', name: 'Electronics' },
  { id: '4', name: 'Home' },
  { id: '5', name: 'Appliances' },
];

const products = [
  {
    id: '1',
    name: 'iPhone 14',
    price: 59999,
    oldPrice: 69999,
    image:
      'https://m.media-amazon.com/images/I/61bK6PMOC3L._SX679_.jpg',
  },
  {
    id: '2',
    name: 'Nike Shoes',
    price: 3999,
    oldPrice: 5999,
    image:
      'https://static.nike.com/a/images/t_default/1c8d5fce-8dc4-4c72-bdd4-8152ef749acd/air-max-90-shoes.png',
  },
];

const HomeScreen = () => {
  const { addToCart } = useContext(CartContext);

  return (
    <ScrollView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.logo}>QuickKart</Text>
        <TextInput
          placeholder="Search for products"
          placeholderTextColor="#555"
          style={styles.search}
        />
      </View>

      {/* OFFER BANNER */}
      <View style={styles.banner}>
        <Text style={styles.bannerText}>🔥 Big Billion Sale is Live!</Text>
      </View>

      {/* CATEGORIES */}
      <Text style={styles.sectionTitle}>Categories</Text>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={categories}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.categoryCard}>
            <Text style={styles.categoryText}>{item.name}</Text>
          </View>
        )}
      />

      {/* PRODUCTS */}
      <Text style={styles.sectionTitle}>Trending Deals</Text>
      <View style={styles.productContainer}>
        {products.map((item) => (
          <View key={item.id} style={styles.productCard}>
            <Image source={{ uri: item.image }} style={styles.productImage} />

            <Text numberOfLines={1} style={styles.productName}>
              {item.name}
            </Text>

            <View style={styles.priceRow}>
              <Text style={styles.price}>₹{item.price}</Text>
              <Text style={styles.oldPrice}>₹{item.oldPrice}</Text>
            </View>

            <TouchableOpacity
              style={styles.addBtn}
              onPress={() => addToCart(item)}
            >
              <Text style={styles.addText}>Add</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6f7',
  },
  header: {
    backgroundColor: '#2874f0',
    padding: 15,
  },
  logo: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  search: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
  },
  banner: {
    backgroundColor: '#ff9f00',
    margin: 15,
    padding: 15,
    borderRadius: 10,
  },
  bannerText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginHorizontal: 15,
    marginVertical: 10,
  },
  categoryCard: {
    backgroundColor: '#fff',
    padding: 15,
    marginHorizontal: 10,
    borderRadius: 10,
    elevation: 3,
  },
  categoryText: {
    fontWeight: '600',
  },
  productContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
  },
  productCard: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 3,
  },
  productImage: {
    width: '100%',
    height: 120,
    resizeMode: 'contain',
  },
  productName: {
    fontWeight: '600',
    marginTop: 5,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
  },
  price: {
    fontWeight: 'bold',
    color: '#000',
    marginRight: 5,
  },
  oldPrice: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },
  addBtn: {
    backgroundColor: '#ff9f00',
    padding: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  addText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
