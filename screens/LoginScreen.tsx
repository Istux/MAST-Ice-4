import React, { useRef } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Animated, TextInput, KeyboardAvoidingView, Platform } from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../App";

type LoginNavProp = StackNavigationProp<RootStackParamList, "Login">;

export default function LoginScreen({ navigation }: { navigation: LoginNavProp }) {
  const fade = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(fade, { toValue: 1, duration: 700, useNativeDriver: true }).start();
  }, []);

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <Animated.View style={[styles.container, { opacity: fade }]}>
        <Text style={styles.title}>Car Hire</Text>
        <Text style={styles.subtitle}>Pick a role to continue</Text>

        <View style={styles.form}>
          <TextInput placeholder="Email" placeholderTextColor="#aaa" style={styles.input} />
          <TextInput placeholder="Password" placeholderTextColor="#aaa" style={styles.input} secureTextEntry />
        </View>

        <TouchableOpacity style={[styles.btn, styles.adminBtn]} onPress={() => navigation.navigate("AdminAddCar")}>
          <Text style={styles.btnText}>Login as Admin</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.btn, styles.customerBtn]} onPress={() => navigation.navigate("CustomerBrowse")}>
          <Text style={styles.btnText}>Login as Customer</Text>
        </TouchableOpacity>

        <Text style={styles.hint}>no real accounts required.</Text>
      </Animated.View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a", alignItems: "center", justifyContent: "center", padding: 20 },
  title: { color: "#06b6d4", fontSize: 36, fontWeight: "800", letterSpacing: 1 },
  subtitle: { color: "#9aa4b2", marginTop: 8, marginBottom: 20 },
  form: { width: "100%", marginBottom: 18 },
  input: {
    backgroundColor: "#0b1220",
    color: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  btn: { width: "100%", padding: 14, borderRadius: 12, alignItems: "center", marginVertical: 6 },
  adminBtn: { backgroundColor: "#ef4444" },
  customerBtn: { backgroundColor: "#06b6d4" },
  btnText: { color: "#fff", fontWeight: "700" },
  hint: { color: "#8892a8", marginTop: 12 },
});
