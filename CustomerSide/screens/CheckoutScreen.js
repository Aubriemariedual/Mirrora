import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  Modal,
  Alert,
  ScrollView,
  Dimensions
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useFonts as useLeagueSpartan, LeagueSpartan_700Bold } from "@expo-google-fonts/league-spartan";
import { useFonts as useMontserrat, Montserrat_400Regular, Montserrat_600SemiBold } from "@expo-google-fonts/montserrat";

const { width } = Dimensions.get('window');

const CheckoutScreen = ({ navigation }) => {
  const [leagueSpartanLoaded] = useLeagueSpartan({ LeagueSpartan_700Bold });
  const [montserratLoaded] = useMontserrat({ Montserrat_400Regular, Montserrat_600SemiBold });
  
  const [showPaymentAlert, setShowPaymentAlert] = useState(false);
  const [referenceNumber, setReferenceNumber] = useState('');
  const [showReferenceInput, setShowReferenceInput] = useState(false);

  if (!leagueSpartanLoaded || !montserratLoaded) return null;

  // Sample data - replace with actual data
  const orderItem = {
    name: "Floor Standing Mirror",
    size: "Size: 60.2\" x 51.2\"",
    price: 2000,
    quantity: 1,
    image: "https://via.placeholder.com/80x80/f0f0f0/cccccc?text=Mirror"
  };

  const deliveryFee = 0;
  const subtotal = orderItem.price * orderItem.quantity;
  const total = subtotal + deliveryFee;
  const firstPayment = Math.ceil(total * 0.5); // 50% down payment

  const handlePlaceOrder = () => {
    if (!showReferenceInput) {
      setShowPaymentAlert(true);
      return;
    }
    
    if (!referenceNumber.trim()) {
      Alert.alert('Error', 'Please enter your payment reference number');
      return;
    }

    // Process order
    console.log('Order placed with reference:', referenceNumber);
    Alert.alert('Success', 'Order placed successfully!');
  };

  const handlePaymentConfirm = () => {
    setShowPaymentAlert(false);
    setShowReferenceInput(true);
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Icon name="chevron-left" size={28} color="#000" />
          </TouchableOpacity>
          
          <Text style={[styles.headerTitle, { fontFamily: 'LeagueSpartan_700Bold' }]}>
            Check out
          </Text>
          
          <View style={styles.headerSpacer} />
        </View>

        {/* Product Item */}
        <View style={styles.productSection}>
          <View style={styles.productContainer}>
            <Image 
              source={{ uri: orderItem.image }} 
              style={styles.productImage}
            />
            <View style={styles.productInfo}>
              <Text style={[styles.productName, { fontFamily: 'Montserrat_600SemiBold' }]}>
                {orderItem.name}
              </Text>
              <Text style={[styles.productSize, { fontFamily: 'Montserrat_400Regular' }]}>
                {orderItem.size}
              </Text>
              <View style={styles.productPriceRow}>
                <Text style={[styles.productPrice, { fontFamily: 'Montserrat_600SemiBold' }]}>
                  ₱ {orderItem.price.toLocaleString()}
                </Text>
                <Text style={[styles.productQuantity, { fontFamily: 'Montserrat_400Regular' }]}>
                  x{orderItem.quantity}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Address Section */}
        <View style={styles.addressSection}>
          <View style={styles.addressContainer}>
            <View style={styles.addressInfo}>
              <Text style={[styles.sectionTitle, { fontFamily: 'Montserrat_600SemiBold' }]}>
                Address
              </Text>
              <Text style={[styles.addressText, { fontFamily: 'Montserrat_400Regular' }]}>
                City J23 Toriying Street, Mactan Proper, Lapu-Lapu
              </Text>
            </View>
            <TouchableOpacity style={styles.editButton}>
              <Icon name="pencil-outline" size={16} color="#666" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Order Summary */}
        <View style={styles.summarySection}>
          <Text style={[styles.sectionTitle, { fontFamily: 'Montserrat_600SemiBold' }]}>
            Order Summary
          </Text>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { fontFamily: 'Montserrat_400Regular' }]}>
              Subtotal:
            </Text>
            <Text style={[styles.summaryValue, { fontFamily: 'Montserrat_400Regular' }]}>
              ₱ {subtotal.toLocaleString()}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { fontFamily: 'Montserrat_400Regular' }]}>
              Delivery Fee:
            </Text>
            <Text style={[styles.summaryValue, { fontFamily: 'Montserrat_400Regular' }]}>
              {deliveryFee === 0 ? 'Free' : `₱ ${deliveryFee.toLocaleString()}`}
            </Text>
          </View>
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={[styles.totalLabel, { fontFamily: 'Montserrat_600SemiBold' }]}>
              Total
            </Text>
            <Text style={[styles.totalValue, { fontFamily: 'Montserrat_600SemiBold' }]}>
              ₱ {total.toLocaleString()}
            </Text>
          </View>
        </View>

        {/* Payment Method */}
        <View style={styles.paymentSection}>
          <Text style={[styles.sectionTitle, { fontFamily: 'Montserrat_600SemiBold' }]}>
            Payment Method
          </Text>
          
          {/* Bank Transfer Option */}
          <View style={styles.paymentOption}>
            <View style={styles.radioContainer}>
              <View style={styles.radioSelected} />
              <Text style={[styles.paymentMethodText, { fontFamily: 'Montserrat_600SemiBold' }]}>
                Bank Transfer
              </Text>
            </View>
          </View>

          {/* Payment Notice */}
          <View style={styles.noticeContainer}>
            <Text style={[styles.noticeText, { fontFamily: 'Montserrat_400Regular' }]}>
              50% down payment is required upon placing the order
            </Text>
          </View>

          {/* First Payment Amount */}
          <View style={styles.firstPaymentContainer}>
            <View style={styles.firstPaymentRow}>
              <Text style={[styles.firstPaymentLabel, { fontFamily: 'Montserrat_600SemiBold' }]}>
                First Payment Amount:
              </Text>
              <Text style={[styles.firstPaymentAmount, { fontFamily: 'Montserrat_600SemiBold' }]}>
                ₱ {firstPayment.toLocaleString()}
              </Text>
            </View>
          </View>

          {/* BPI Bank Details */}
          <View style={styles.bankDetailsContainer}>
            <View style={styles.bankInfo}>
              <View style={styles.bankIcon}>
                <Text style={[styles.bankIconText, { fontFamily: 'Montserrat_600SemiBold' }]}>
                  BPI
                </Text>
              </View>
              <View style={styles.bankTextInfo}>
                <Text style={[styles.bankName, { fontFamily: 'Montserrat_600SemiBold' }]}>
                  Bank of the Philippine Islands
                </Text>
                <Text style={[styles.accountHolder, { fontFamily: 'Montserrat_400Regular' }]}>
                  John Doe
                </Text>
              </View>
            </View>
            <Text style={[styles.accountNumber, { fontFamily: 'Montserrat_400Regular' }]}>
              ••••••273
            </Text>
          </View>

          {/* Reference Number Input */}
          {showReferenceInput && (
            <View style={styles.referenceContainer}>
              <Text style={[styles.referenceLabel, { fontFamily: 'Montserrat_600SemiBold' }]}>
                Payment Reference Number
              </Text>
              <TextInput
                style={[styles.referenceInput, { fontFamily: 'Montserrat_400Regular' }]}
                value={referenceNumber}
                onChangeText={setReferenceNumber}
                placeholder="Enter your payment reference number"
                placeholderTextColor="#999"
              />
              <Text style={[styles.referenceHint, { fontFamily: 'Montserrat_400Regular' }]}>
                Enter the reference number from your bank transfer
              </Text>
            </View>
          )}

          {/* Add New Card */}
          <TouchableOpacity style={styles.addCardButton}>
            <Icon name="plus" size={16} color="#666" />
            <Text style={[styles.addCardText, { fontFamily: 'Montserrat_400Regular' }]}>
              Add new card
            </Text>
          </TouchableOpacity>
        </View>

        {/* Place Order Button */}
        <View style={styles.orderButtonContainer}>
          <TouchableOpacity
            onPress={handlePlaceOrder}
            style={styles.orderButton}
          >
            <Text style={[styles.orderButtonText, { fontFamily: 'Montserrat_600SemiBold' }]}>
              {showReferenceInput ? 'Confirm Order' : 'Place Order'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Payment Alert Modal */}
      <Modal
        visible={showPaymentAlert}
        transparent
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <View style={styles.alertIconContainer}>
                <Ionicons name="alert-circle" size={24} color="#f59e0b" />
              </View>
              <View style={styles.modalTitleContainer}>
                <Text style={[styles.modalTitle, { fontFamily: 'Montserrat_600SemiBold' }]}>
                  Payment Required
                </Text>
                <Text style={[styles.modalSubtitle, { fontFamily: 'Montserrat_400Regular' }]}>
                  50% Down Payment
                </Text>
              </View>
            </View>
            
            <View style={styles.modalContent}>
              <Text style={[styles.modalText, { fontFamily: 'Montserrat_400Regular' }]}>
                You need to pay <Text style={{ fontFamily: 'Montserrat_600SemiBold' }}>₱ {firstPayment.toLocaleString()}</Text> (50% of total amount) to proceed with your order.
              </Text>
              <View style={styles.modalBankDetails}>
                <Text style={[styles.modalBankText, { fontFamily: 'Montserrat_400Regular' }]}>
                  <Text style={{ fontFamily: 'Montserrat_600SemiBold' }}>Bank Details:</Text>{'\n'}
                  Bank of the Philippine Islands{'\n'}
                  Account Name: John Doe{'\n'}
                  Account Number: ••••••273
                </Text>
              </View>
            </View>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                onPress={() => setShowPaymentAlert(false)}
                style={styles.cancelButton}
              >
                <Text style={[styles.cancelButtonText, { fontFamily: 'Montserrat_400Regular' }]}>
                  Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handlePaymentConfirm}
                style={styles.confirmButton}
              >
                <Text style={[styles.confirmButtonText, { fontFamily: 'Montserrat_600SemiBold' }]}>
                  I'll Pay Now
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  backButton: {
    padding: 8,
    marginLeft: -8,
  },
  headerTitle: {
    fontSize: 18,
    color: '#111827',
  },
  headerSpacer: {
    width: 24,
  },
  productSection: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  productContainer: {
    flexDirection: 'row',
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#f3f4f6',
  },
  productInfo: {
    flex: 1,
    marginLeft: 12,
  },
  productName: {
    fontSize: 16,
    color: '#111827',
  },
  productSize: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 4,
  },
  productPriceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  productPrice: {
    fontSize: 16,
    color: '#111827',
  },
  productQuantity: {
    fontSize: 14,
    color: '#6b7280',
  },
  addressSection: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  addressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  addressInfo: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 16,
    color: '#111827',
    marginBottom: 8,
  },
  addressText: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
  },
  editButton: {
    padding: 4,
    marginLeft: 8,
  },
  summarySection: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#4b5563',
  },
  summaryValue: {
    fontSize: 14,
    color: '#111827',
  },
  totalRow: {
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
    marginBottom: 0,
  },
  totalLabel: {
    fontSize: 16,
    color: '#111827',
  },
  totalValue: {
    fontSize: 16,
    color: '#111827',
  },
  paymentSection: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  paymentOption: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  radioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioSelected: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#3b82f6',
    marginRight: 12,
  },
  paymentMethodText: {
    fontSize: 16,
    color: '#111827',
  },
  noticeContainer: {
    backgroundColor: '#fef3cd',
    borderWidth: 1,
    borderColor: '#fed7aa',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  noticeText: {
    fontSize: 14,
    color: '#92400e',
  },
  firstPaymentContainer: {
    backgroundColor: '#dbeafe',
    borderWidth: 1,
    borderColor: '#bfdbfe',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  firstPaymentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  firstPaymentLabel: {
    fontSize: 14,
    color: '#1e40af',
  },
  firstPaymentAmount: {
    fontSize: 16,
    color: '#1e3a8a',
  },
  bankDetailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  bankInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bankIcon: {
    width: 32,
    height: 32,
    backgroundColor: '#1e3a8a',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  bankIconText: {
    color: '#fff',
    fontSize: 10,
  },
  bankTextInfo: {
    flex: 1,
  },
  bankName: {
    fontSize: 14,
    color: '#111827',
  },
  accountHolder: {
    fontSize: 12,
    color: '#6b7280',
  },
  accountNumber: {
    fontSize: 14,
    color: '#111827',
  },
  referenceContainer: {
    marginBottom: 16,
  },
  referenceLabel: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 8,
  },
  referenceInput: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: '#111827',
  },
  referenceHint: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
  },
  addCardButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#d1d5db',
    borderStyle: 'dashed',
    borderRadius: 8,
    padding: 12,
  },
  addCardText: {
    fontSize: 16,
    color: '#4b5563',
    marginLeft: 8,
  },
  orderButtonContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#fff',
  },
  orderButton: {
    backgroundColor: '#b45309',
    borderRadius: 25,
    paddingVertical: 16,
    alignItems: 'center',
  },
  orderButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  modalContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 24,
    width: '100%',
    maxWidth: 320,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  alertIconContainer: {
    width: 40,
    height: 40,
    backgroundColor: '#fef3cd',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  modalTitleContainer: {
    flex: 1,
  },
  modalTitle: {
    fontSize: 16,
    color: '#111827',
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#4b5563',
  },
  modalContent: {
    marginBottom: 24,
  },
  modalText: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginBottom: 12,
  },
  modalBankDetails: {
    backgroundColor: '#f9fafb',
    borderRadius: 8,
    padding: 12,
  },
  modalBankText: {
    fontSize: 12,
    color: '#4b5563',
    lineHeight: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 14,
    color: '#374151',
  },
  confirmButton: {
    flex: 1,
    backgroundColor: '#b45309',
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
  },
  confirmButtonText: {
    fontSize: 14,
    color: '#fff',
  },
});

export default CheckoutScreen;