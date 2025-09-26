import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from "react-native";
import { useCars } from "../context/CarsContext";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../App";

type Nav = StackNavigationProp<RootStackParamList, "AdminAddCar">;

export default function AdminAddCarScreen({ navigation }: { navigation: Nav }) {
  const { addCar, cars } = useCars();
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [costPerDay, setCostPerDay] = useState("");
  const [image, setImage] = useState("");

  function handleAdd() {
    const cost = Number(costPerDay);
    if (!make || !model || !cost || cost <= 0) {
      Alert.alert("Validation", "Please add valid make, model and positive cost per day.");
      return;
    }

    const imageUrl = image || "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=800&q=60";
    addCar({ make, model, costPerDay: cost, image: imageUrl });

    // clear fields as required
    setMake("");
    setModel("");
    setCostPerDay("");
    setImage("");

    Alert.alert("Success", "Car added to listing.");
  }

  return (
    <ScrollView style={styles.page} contentContainerStyle={{ padding: 20 }}>
      <Text style={styles.heading}>Admin Add a Car</Text>

      <TextInput placeholder="Make (e.g. Toyota)" placeholderTextColor="#aaa" value={make} onChangeText={setMake} style={styles.input} />
      <TextInput placeholder="Model (e.g. Corolla)" placeholderTextColor="#aaa" value={model} onChangeText={setModel} style={styles.input} />
      <TextInput placeholder="Cost per day (USD)" placeholderTextColor="#aaa" value={costPerDay} onChangeText={setCostPerDay} style={styles.input} keyboardType="numeric" />
      <TextInput placeholder="Image URL (optional)" placeholderTextColor="#aaa" value={image} onChangeText={setImage} style={styles.input} />

      <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
        <Text style={styles.addBtnText}>Add Car</Text>
      </TouchableOpacity>

      <Text style={styles.listTitle}>Current cars ({cars.length})</Text>
      {cars.map((c) => (
        <View key={c.id} style={styles.listItem}>
          <Text style={{ color: "#fff" }}>{c.make} {c.model} — ${c.costPerDay}/day</Text>
        </View>
      ))}

      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.navigate("Login")}>
        <Text style={{ color: "#042a2b", fontWeight: "700" }}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#0b1220" },
  heading: { color: "#06b6d4", fontSize: 26, fontWeight: "800", marginBottom: 16, marginTop: 6, textAlign: "center" },
  input: { backgroundColor: "#0f1724", color: "#fff", padding: 12, borderRadius: 10, marginBottom: 10 },
  addBtn: { backgroundColor: "#22c55e", padding: 14, borderRadius: 12, alignItems: "center", marginTop: 6 },
  addBtnText: { color: "#042a2b", fontWeight: "800" },
  listTitle: { color: "#9aa4b2", marginTop: 20, marginBottom: 8 },
  listItem: { backgroundColor: "#071022", padding: 10, borderRadius: 8, marginBottom: 8 },
  backBtn: { marginTop: 18, backgroundColor: "#fff", padding: 12, borderRadius: 10, alignItems: "center", marginBottom: 40 },
});
