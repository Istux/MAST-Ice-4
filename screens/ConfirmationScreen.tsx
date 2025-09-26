import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../App";
import { useCars } from "../context/CarsContext";
import { StackNavigationProp } from "@react-navigation/stack";

type Route = RouteProp<RootStackParamList, "Confirmation">;
type Nav = StackNavigationProp<RootStackParamList, "Confirmation">;

export default function ConfirmationScreen({ route, navigation }: { route: Route; navigation: Nav }) {
  const { bookings, getCarById } = useCars();
  const bookingId = route.params?.bookingId;
  const booking = bookings.find((b) => b.id === bookingId) || bookings[0];

  if (!booking) {
    return (
      <View style={styles.center}>
        <Text style={{ color: "#fff" }}>No booking found.</Text>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("CustomerBrowse")}>
          <Text style={{ color: "#042a2b", fontWeight: "800" }}>Back to Browse</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const car = getCarById(booking.carId);

  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>Booking Confirmed</Text>
      {car && <Image source={{ uri: car.image }} style={styles.image} />}
      <View style={styles.card}>
        <Text style={styles.line}><Text style={styles.label}>Car: </Text>{car ? `${car.make} ${car.model}` : booking.carId}</Text>
        <Text style={styles.line}><Text style={styles.label}>Days booked: </Text>{booking.days}</Text>
        <Text style={styles.line}><Text style={styles.label}>Amount due on pickup: </Text>${booking.total.toFixed(2)}</Text>
      </View>

      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("CustomerBrowse")}>
        <Text style={{ color: "#042a2b", fontWeight: "800" }}>Back to Browse</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, { marginTop: 8, backgroundColor: "#ef4444" }]} onPress={() => navigation.navigate("Login")}>
        <Text style={{ color: "#fff", fontWeight: "800" }}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1, backgroundColor: "#071022", alignItems: "center", paddingTop: 40 },
  title: { color: "#06b6d4", fontSize: 24, fontWeight: "800" },
  image: { width: 320, height: 180, borderRadius: 12, marginTop: 20 },
  card: { backgroundColor: "#0b1220", padding: 18, marginTop: 18, borderRadius: 12, width: "90%" },
  line: { color: "#fff", marginBottom: 8 },
  label: { color: "#9aa4b2", fontWeight: "700" },
  btn: { backgroundColor: "#fff", padding: 12, borderRadius: 10, width: "90%", alignItems: "center", marginTop: 18 },
  center: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#071022" },
});
