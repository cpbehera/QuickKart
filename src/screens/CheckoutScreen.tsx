import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ToastAndroid,
  ScrollView,
} from 'react-native';
import { CartContext } from '../context/CartContext';
import { useNavigation } from '@react-navigation/native';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

const CheckoutScreen = () => {
  const { cartItems, getTotal } = useContext(CartContext);
  const navigation = useNavigation<any>();

  const handlePlaceOrder = () => {
    ToastAndroid.show('Order Placed Successfully 🎉', ToastAndroid.LONG);
    navigation.navigate('Payment');
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        <Text style={styles.heading}>Order Summary</Text>

        {/* 🛒 Items Card */}
        <View style={styles.card}>
          {cartItems.map((item: CartItem) => (
            <View key={item.id} style={styles.itemRow}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemQty}>x{item.quantity}</Text>
              <Text style={styles.itemPrice}>
                ₹{item.price * item.quantity}
              </Text>
            </View>
          ))}
        </View>

        {/* 💰 Price Details */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Price Details</Text>

          <View style={styles.priceRow}>
            <Text>Items Total</Text>
            <Text>₹{getTotal()}</Text>
          </View>

          <View style={styles.priceRow}>
            <Text>Delivery Fee</Text>
            <Text style={{ color: 'green' }}>FREE</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.priceRow}>
            <Text style={styles.totalLabel}>Total Amount</Text>
            <Text style={styles.totalAmount}>₹{getTotal()}</Text>
          </View>
        </View>

        {/* 📍 Address */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Delivery Address</Text>
          <Text style={styles.addressText}>Chinmaya Prasad</Text>
          <Text style={styles.addressText}>
            Bhubaneswar, Odisha
          </Text>
          <Text style={styles.addressText}>PIN: 751001</Text>
        </View>
      </ScrollView>

      {/* 🔥 Bottom Sticky Bar */}
      <View style={styles.bottomBar}>
        <View>
          <Text style={{ fontSize: 12 }}>Total</Text>
          <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
            ₹{getTotal()}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.placeOrderBtn}
          onPress={handlePlaceOrder}
        >
          <Text style={styles.placeOrderText}>Place Order</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CheckoutScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6f7',
    padding: 15,
  },

  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    elevation: 2,
  },

  sectionTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 10,
  },

  itemRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },

  itemName: {
    flex: 1,
  },

  itemQty: {
    width: 30,
    textAlign: 'center',
  },

  itemPrice: {
    width: 80,
    textAlign: 'right',
  },

  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 4,
  },

  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 10,
  },

  totalLabel: {
    fontWeight: 'bold',
  },

  totalAmount: {
    fontWeight: 'bold',
    fontSize: 16,
  },

  addressText: {
    marginBottom: 3,
    color: '#444',
  },

  bottomBar: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 80,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#eee',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    elevation: 10,
  },

  placeOrderBtn: {
    backgroundColor: '#fb641b',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
  },

  placeOrderText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
