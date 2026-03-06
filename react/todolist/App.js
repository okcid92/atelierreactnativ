import React from "react";
import { StatusBar } from "expo-status-bar";
import { StyleSheet } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import PageAccueil from "./src/pages/Accueil";
import PageDetails from "./src/pages/Details";
import PageAjout from "./src/pages/Ajout";
import PageListe from "./src/pages/Liste";

// Créer la pile de navigation
const Stack = createNativeStackNavigator();

// Configurer les routes dans App
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Accueil"
        screenOptions={{
          headerStyle: {
            backgroundColor: "#228CDB",
          },
          headerTintColor: "#fff",
          headerTitleStyle: {
            fontWeight: "bold",
          },
        }}
      >
        <Stack.Screen
          name="Accueil"
          component={PageAccueil}
          options={{ title: "Accueil" }}
        />
        <Stack.Screen
          name="Ajout"
          component={PageAjout}
          options={{ title: "Ajouter une personne" }}
        />
        <Stack.Screen
          name="Liste"
          component={PageListe}
          options={{ title: "Liste des personnes" }}
        />
        <Stack.Screen
          name="Details"
          component={PageDetails}
          options={{ title: "Détails" }}
        />
      </Stack.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
