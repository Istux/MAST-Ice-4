import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { CarsProvider } from "./context/CarsContext";
import LoginScreen from "./screens/LoginScreen";
import AdminAddCarScreen from "./screens/AdminAddCarScreen";
import CustomerBrowseScreen from "./screens/CustomerBrowseScreen";
import ConfirmationScreen from "./screens/ConfirmationScreen";

export type RootStackParamList = {
  Login: undefined;
  AdminAddCar: undefined;
  CustomerBrowse: undefined;
  Confirmation: { bookingId: string } | undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <CarsProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="AdminAddCar" component={AdminAddCarScreen} />
          <Stack.Screen name="CustomerBrowse" component={CustomerBrowseScreen} />
          <Stack.Screen name="Confirmation" component={ConfirmationScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </CarsProvider>
  );
}
