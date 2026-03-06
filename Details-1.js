import { StyleSheet, Text, View, Button } from 'react-native';

export default function PageDetails({navigation }) {
  return (
    <View style={styles.container}>
      <Text>Détails de !</Text>
      <Button title="Accueil" onPress={() => navigation.push('Accueil')} />
      <Button title="Ajout" onPress={() => navigation.push('Ajout')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});