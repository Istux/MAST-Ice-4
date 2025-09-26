import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Car } from "../context/CarsContext";

type Props = {
  car: Car;
  onSelect?: (carId: string) => void;
  showRentButton?: boolean;
};

export default function CarCard({ car, onSelect, showRentButton = true }: Props) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: car.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.title}>{car.make} {car.model}</Text>
        <Text style={styles.price}>${car.costPerDay.toFixed(2)} / day</Text>
        {showRentButton && (
          <TouchableOpacity style={styles.button} onPress={() => onSelect && onSelect(car.id)}>
            <Text style={styles.buttonText}>Rent</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#121212",
    borderRadius: 12,
    overflow: "hidden",
    marginVertical: 8,
    elevation: 3,
  },
  image: {
    width: 120,
    height: 90,
  },
  info: {
    flex: 1,
    padding: 10,
    justifyContent: "center",
  },
  title: { color: "#fff", fontWeight: "700", fontSize: 16 },
  price: { color: "#ddd", marginTop: 6 },
  button: {
    marginTop: 8,
    backgroundColor: "#06b6d4",
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  buttonText: { color: "#042a2b", fontWeight: "700" },
});
