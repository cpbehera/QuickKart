import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

interface Category {
  id: string;
  name: string;
  icon: string;
}

const categories: Category[] = [
  { id: '1', name: 'Mobiles', icon: 'mobile' },
  { id: '2', name: 'Fashion', icon: 'shopping-bag' },
  { id: '3', name: 'Electronics', icon: 'tv' },
  { id: '4', name: 'Home', icon: 'home' },
  { id: '5', name: 'Beauty', icon: 'diamond' },
  { id: '6', name: 'Grocery', icon: 'shopping-cart' },
];

interface Product {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  image: string;
  category: string;
  rating?: number;
}

const products: Product[] = [
  {
    id: '1',
    name: 'iPhone 14',
    price: 59999,
    oldPrice: 69999,
    discount: 14,
    rating: 4.3,
    image: 'https://m.media-amazon.com/images/I/61bK6PMOC3L._SL1500_.jpg',
    category: '1',
  },
  {
    id: '2',
    name: 'Samsung Galaxy',
    price: 49999,
    rating: 4,
    image: 'https://m.media-amazon.com/images/I/61VfL-aiToL._SL1500_.jpg',
    category: '1',
  },
  {
    id: '3',
    name: 'Men Shirt',
    price: 999,
    rating: 3.3,
    image: 'https://m.media-amazon.com/images/I/61L1ItFgFHL._UX679_.jpg',
    category: '2',
  },
];


const CategoriesScreen = () => {
  const navigation = useNavigation<any>();
  const [selected, setSelected] = useState('1');
  const filteredProducts = products.filter(
    (item) => item.category === selected
  );

  return (
    <SafeAreaView style={styles.container}>

      {/* LEFT MENU */}
      <View style={styles.leftMenu}>
        <FlatList
          data={categories}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.categoryItem,
                selected === item.id && styles.activeCategory,
              ]}
              onPress={() => setSelected(item.id)}
            >
              <FontAwesome name={item.icon} size={18} />
              <Text style={styles.categoryText}>{item.name}</Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* RIGHT GRID */}
      <View style={styles.rightContent}>
        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => item.id}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.productCard}
              onPress={() =>
                navigation.getParent()?.navigate('ProductDetail', {
                  product: item,
                })
              }>
              {item.discount && (
                <View style={styles.discountBadge}>
                  <Text style={styles.discountText}>
                    {item.discount}% OFF
                  </Text>
                </View>
              )}
              <Image source={{ uri: item.image }} style={styles.productImage} />
              <Text numberOfLines={1} style={styles.productName}>
                {item.name}
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={styles.productPrice}>₹{item.price}</Text>

                {item.oldPrice && (
                  <Text style={styles.oldPrice}>
                    ₹{item.oldPrice}
                  </Text>
                )}
              </View>
            </TouchableOpacity>
          )}
        />
      </View>

    </SafeAreaView>
  );
};

export default CategoriesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: '#f1f3f6', // 👈 Flipkart type soft grey
    paddingTop: 20, // 👈 upar margin
  },

  leftMenu: {
    width: 90,
    backgroundColor: '#fff',
    paddingTop: 10,
    borderRightWidth: 1,
    borderColor: '#eee',
  },

  categoryItem: {
    alignItems: 'center',
    paddingVertical: 14,
  },

  selectedCategory: {
    backgroundColor: '#e8f0fe',
    borderLeftWidth: 4,
    borderLeftColor: '#2874f0',
  },

  activeCategory: {
    backgroundColor: '#e3f2fd',
    borderLeftWidth: 4,
    borderLeftColor: '#2874f0',
  },

  categoryText: {
    fontSize: 13,
  },

  activeText: {
    color: '#2874f0',
    fontWeight: 'bold',
  },

  rightContent: {
    flex: 1,
    paddingHorizontal: 12,
  },

  productCard: {
    flex: 1,
    backgroundColor: '#fff',
    margin: 6,
    borderRadius: 12,
    padding: 10,
    elevation: 2,
  },

  oldPrice: {
    textDecorationLine: 'line-through',
    color: 'gray',
    marginLeft: 6,
    fontSize: 12,
  },

  productImage: {
    width: '100%',
    height: 100,
    resizeMode: 'contain',
  },

  productName: {
    fontSize: 13,
    marginTop: 6,
  },

  productPrice: {
    fontWeight: 'bold',
    marginTop: 4,
    color: '#212121',
  },

  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  subText: {
    color: 'gray',
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#d32f2f',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 4,
    zIndex: 1,
  },

  discountText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
});
