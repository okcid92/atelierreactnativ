import { useAsyncStorage } from "@react-native-async-storage/async-storage";
import { StyleSheet, View } from "react-native";
import { Formik } from "formik";
import uuid from "react-native-uuid";
import { Text } from "react-native-elements";
import { Button, Input } from "react-native-elements";

export default function PageAjout({ navigation }) {
  const { getItem, setItem } = useAsyncStorage("pers");

  function ajout(values) {
    if (!values.nom || !values.prenom) {
      console.log("Nom et prénom obligatoires");
      return;
    }
    // Récupérer la liste des personnes et ajouter la nouvelle
    getItem()
      .then((persJSON) => {
        let pers = persJSON ? JSON.parse(persJSON) : [];
        // Ajout de la nouvelle personne
        pers.push({
          id: uuid.v4(),
          nom: values.nom,
          prenom: values.prenom,
        });
        // Sauvegarde la liste
        setItem(JSON.stringify(pers))
          .then(() => {
            // Navigate back to home screen
            console.log("Ajout OK");
            navigation.navigate("Liste");
          })
          .catch((err) => {
            console.error(err);
          });
      })
      .catch((err) => {
        console.error(err);
      });
  }

  return (
    <Formik initialValues={{ nom: "", prenom: "" }} onSubmit={ajout}>
      {({ handleChange, handleBlur, handleSubmit, values }) => (
        <View style={style.container}>
          <Text h3>Nouvelle personne</Text>
          <Input
            placeholder="Votre nom"
            onChangeText={handleChange("nom")}
            onBlur={handleBlur("nom")}
            style={style.input}
            value={values.nom}
          />
          <Input
            placeholder="Votre prénom"
            onChangeText={handleChange("prenom")}
            onBlur={handleBlur("prenom")}
            style={style.input}
            value={values.prenom}
          />
          <Button
            title="Valider"
            onPress={handleSubmit}
            style={style.button}
            buttonStyle={{ backgroundColor: "#228CDB" }}
          />
        </View>
      )}
    </Formik>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    padding: 10,
  },
  input: {
    marginTop: 10,
  },
  button: {
    backgroundColor: "#228CDB",
  },
});
