import { useAsyncStorage } from "@react-native-async-storage/async-storage";
import { StyleSheet, FlatList, View, TouchableOpacity } from "react-native";
import React, { useEffect, useState } from "react";
import { Card, Text } from "react-native-elements";

export default function PageListe({ navigation }) {
  const { getItem } = useAsyncStorage("pers");
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  function getListe() {
    getItem()
      .then((persJSON) => {
        const pers = persJSON ? JSON.parse(persJSON) : [];
        setItems(pers);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
      });
  }

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", getListe);
    return unsubscribe;
  }, [navigation]);

  function renderCard({ item }) {
    return (
      <TouchableOpacity
        onPress={() => navigation.navigate("Details", { person: item })}
      >
        <Card>
          <Card.Title style={styles.cardTitle}>
            {item.prenom} {item.nom}
          </Card.Title>
          <Text style={styles.cardText}>ID: {item.id}</Text>
        </Card>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      {items.length === 0 && !loading ? (
        <Text>Aucune personne enregistrée</Text>
      ) : (
        <FlatList
          refreshing={loading}
          onRefresh={getListe}
          style={styles.list}
          data={items}
          renderItem={renderCard}
          keyExtractor={(item) => item.id}
        />
      )}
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
  list: {
    width: "100%",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
  },
  cardText: {
    fontSize: 12,
    color: "#666",
  },
});
