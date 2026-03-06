import { StyleSheet, Text, View, Button } from "react-native";

export default function PageDetails({ navigation, route }) {
  const person = route?.params?.person;

  return (
    <View style={styles.container}>
      <Text>Détails de la personne</Text>
      {person ? (
        <View>
          <Text style={styles.detailsText}>Nom: {person.nom}</Text>
          <Text style={styles.detailsText}>Prénom: {person.prenom}</Text>
        </View>
      ) : (
        <Text>Aucune personne sélectionnée</Text>
      )}
      <Button title="Accueil" onPress={() => navigation.navigate("Accueil")} />
      <Button title="Liste" onPress={() => navigation.navigate("Liste")} />
      <Button title="Retour" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  detailsText: {
    marginVertical: 10,
    fontSize: 16,
  },
});
