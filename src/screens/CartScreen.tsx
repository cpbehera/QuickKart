import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Image } from 'react-native';
import { CartContext } from '../context/CartContext';

interface Product {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

const CartScreen = () => {
  const { cartItems, increaseQty, decreaseQty, getTotal, removeItem } =
    useContext(CartContext) as {
      cartItems: Product[];
      increaseQty: (id: string) => void;
      decreaseQty: (id: string) => void;
      getTotal: () => number;
      removeItem: (id: string) => void;
    };

  if (cartItems.length === 0) {
    return (
      <View style={styles.center}>
        <Text>Your cart is empty 🛒</Text>
      </View>
    );
  }


  return (
    <View style={styles.container}>
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }: { item: Product }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />

            <View style={styles.details}>
              <Text numberOfLines={1} style={styles.title}>
                {item.name}
              </Text>

              <Text style={styles.price}>₹{item.price}</Text>

              <Text style={styles.subtotal}>
                Subtotal: ₹{item.price * item.quantity}
              </Text>

              <TouchableOpacity
                onPress={() => removeItem(item.id)}
                style={styles.removeBtn}
              >
                <Text style={styles.removeText}>Remove</Text>
              </TouchableOpacity>

              <View style={styles.qtyContainer}>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => decreaseQty(item.id)}
                >
                  <Text style={styles.qtyText}>−</Text>
                </TouchableOpacity>

                <Text style={styles.qtyNumber}>{item.quantity}</Text>

                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => increaseQty(item.id)}
                >
                  <Text style={styles.qtyText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />

      <View style={styles.totalBar}>
        <Text style={styles.totalText}>
          Total: ₹{getTotal()}
        </Text>
      </View>

      <TouchableOpacity style={styles.checkoutBtn}>
        <Text style={styles.checkoutText}>Proceed to Checkout</Text>
      </TouchableOpacity>
    </View>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  container: {
    flex: 1,
    backgroundColor: '#f5f6f7',
    paddingTop: 10,
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginVertical: 8,
    borderRadius: 12,
    padding: 12,
    elevation: 3,
  },

  image: {
    width: 90,
    height: 90,
    resizeMode: 'contain',
    marginRight: 12,
  },

  details: {
    flex: 1,
    justifyContent: 'space-between',
  },

  title: {
    fontWeight: '600',
    fontSize: 15,
  },

  price: {
    fontWeight: 'bold',
    marginTop: 4,
  },

  subtotal: {
    fontSize: 13,
    color: 'gray',
  },

  qtyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },

  qtyBtn: {
    backgroundColor: '#2874f0',
    width: 28,
    height: 28,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },

  qtyText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  qtyNumber: {
    marginHorizontal: 10,
    fontWeight: 'bold',
    fontSize: 15,
  },
  totalBar: {
    marginHorizontal: 15,
    marginTop: 5,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
    elevation: 2,
  },

  totalText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  checkoutBtn: {
    marginHorizontal: 15,
    marginTop: 10,
    marginBottom: 20,
    backgroundColor: '#ff9f00',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    elevation: 3,
  },

  checkoutText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  removeBtn: {
    marginTop: 6,
  },

  removeText: {
    color: 'red',
    fontSize: 13,
    fontWeight: '500',
  },

});
