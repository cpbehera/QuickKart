import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ToastAndroid,
  ScrollView,
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';

const PaymentScreen = () => {
  const navigation = useNavigation<any>();
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);

  const handlePayment = () => {
    if (!selectedMethod) {
      ToastAndroid.show('Please select payment method', ToastAndroid.SHORT);
      return;
    }

    ToastAndroid.show('Payment Successful 🎉', ToastAndroid.LONG);
    navigation.navigate('MainTabs');
  };

  const PaymentOption = ({
    id,
    title,
    icon,
  }: {
    id: string;
    title: string;
    icon: string;
  }) => (
    <TouchableOpacity
      style={[
        styles.optionCard,
        selectedMethod === id && styles.selectedOption,
      ]}
      onPress={() => setSelectedMethod(id)}
    >
      <View style={styles.optionLeft}>
        <FontAwesome name={icon} size={20} color="#2874f0" />
        <Text style={styles.optionText}>{title}</Text>
      </View>

      {selectedMethod === id && (
        <FontAwesome name="check-circle" size={20} color="#2874f0" />
      )}
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={styles.container}>
        <Text style={styles.heading}>Select Payment Method</Text>

        <PaymentOption id="card" title="Credit / Debit Card" icon="credit-card" />
        <PaymentOption id="upi" title="UPI Payment" icon="mobile" />
        <PaymentOption id="netbanking" title="Net Banking" icon="bank" />
        <PaymentOption id="cod" title="Cash on Delivery" icon="money" />
      </ScrollView>

      <TouchableOpacity style={styles.payBtn} onPress={handlePayment}>
        <Text style={styles.payText}>Proceed to Pay</Text>
      </TouchableOpacity>
    </View>
  );
};

export default PaymentScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6f7',
    padding: 15,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  optionCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
  },
  selectedOption: {
    borderWidth: 2,
    borderColor: '#2874f0',
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionText: {
    marginLeft: 12,
    fontSize: 15,
  },
  payBtn: {
    backgroundColor: '#fb641b',
    padding: 16,
    alignItems: 'center',
  },
  payText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
