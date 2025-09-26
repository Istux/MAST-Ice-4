import React, { useState } from "react";
import { View, Text, StyleSheet, FlatList, Modal, TextInput, TouchableOpacity, Alert, Animated } from "react-native";
import { useCars } from "../context/CarsContext";
import CarCard from "../components/CarCard";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../App";

type Nav = StackNavigationProp<RootStackParamList, "CustomerBrowse">;

export default function CustomerBrowseScreen({ navigation }: { navigation: Nav }) {
  const { cars, addBooking } = useCars();
  const [selectedCarId, setSelectedCarId] = useState<string | null>(null);
  const [days, setDays] = useState("1");
  const [modalVisible, setModalVisible] = useState(false);
  const scale = new Animated.Value(0);

  function openModal(carId: string) {
    setSelectedCarId(carId);
    setDays("1");
    setModalVisible(true);
    Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();
  }

  function closeModal() {
    Animated.timing(scale, { toValue: 0, duration: 150, useNativeDriver: true }).start(() => {
      setModalVisible(false);
      setSelectedCarId(null);
    });
  }

  function confirmBooking() {
    const d = Math.max(1, Math.floor(Number(days) || 1));
    const car = cars.find((c) => c.id === selectedCarId);
    if (!car) return;
    const total = d * car.costPerDay;
    const booking = addBooking({ carId: car.id, days: d, total });
    // navigate to confirmation screen with booking id
    setModalVisible(false);
    navigation.navigate("Confirmation", { bookingId: booking.id });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Available Cars</Text>

      <FlatList
        data={cars}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
        renderItem={({ item }) => <CarCard car={item} onSelect={openModal} />}
      />

      <Modal transparent visible={modalVisible} animationType="none">
        <View style={styles.modalBackdrop}>
          <Animated.View style={[styles.modalCard, { transform: [{ scale: scale.interpolate({ inputRange: [0, 1], outputRange: [0.85, 1] }) }] }]}>
            <Text style={styles.modalTitle}>Confirm Booking</Text>
            <Text style={styles.modalLabel}>Days</Text>
            <TextInput style={styles.modalInput} keyboardType="numeric" value={days} onChangeText={setDays} />
            <Text style={styles.modalTotal}>
              Total: $
              {(() => {
                const c = cars.find((c) => c.id === selectedCarId);
                const d = Math.max(1, Math.floor(Number(days) || 1));
                return (c ? c.costPerDay * d : 0).toFixed(2);
              })()}
            </Text>

            <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 12 }}>
              <TouchableOpacity style={styles.cancelBtn} onPress={closeModal}>
                <Text style={{ fontWeight: "700" }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.confirmBtn} onPress={confirmBooking}>
                <Text style={{ color: "#042a2b", fontWeight: "800" }}>Confirm</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </View>
      </Modal>

      <TouchableOpacity style={styles.logoutBtn} onPress={() => navigation.navigate("Login")}>
        <Text style={{ color: "#042a2b", fontWeight: "800" }}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#071022" },
  heading: { color: "#06b6d4", fontSize: 22, fontWeight: "800", padding: 16 },
  modalBackdrop: { flex: 1, backgroundColor: "rgba(2,6,23,0.7)", justifyContent: "center", alignItems: "center" },
  modalCard: { backgroundColor: "#0b1220", padding: 18, borderRadius: 12, width: "86%" },
  modalTitle: { color: "#06b6d4", fontSize: 18, fontWeight: "800", marginBottom: 6 },
  modalLabel: { color: "#9aa4b2", marginTop: 10 },
  modalInput: { backgroundColor: "#071022", color: "#fff", marginTop: 8, padding: 10, borderRadius: 8 },
  modalTotal: { color: "#fff", marginTop: 12, fontWeight: "700" },
  cancelBtn: { backgroundColor: "#fff", padding: 10, borderRadius: 8, width: 120, alignItems: "center" },
  confirmBtn: { backgroundColor: "#22c55e", padding: 10, borderRadius: 8, width: 120, alignItems: "center" },
  logoutBtn: { position: "absolute", bottom: 20, left: 20, right: 20, backgroundColor: "#fff", padding: 12, borderRadius: 10, alignItems: "center" },
});
