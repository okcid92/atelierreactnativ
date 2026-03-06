# Guide pour tester l'application Todo List React Native

## ✅ Structure du projet - Complétée

```
react/todolist/
├── App.js (Navigation configurée avec headers stylisés)
├── index.js
├── app.json
├── package.json (Dépendances installes)
├── src/
│   └── pages/
│       ├── Accueil.js (Page d'accueil avec navigation)
│       ├── Ajout.js (Formulaire pour ajouter une personne)
│       ├── Liste.js (Affiche la liste des personnes)
│       └── Details.js (Affiche les détails d'une personne)
└── assets/
```

## 🚀 Pour tester l'application

### Option 1 : Lancer via terminal

```bash
cd "/home/alou/Documents/atelier react native /react/todolist"
npm start
```

Puis avec l'application Expo Go sur votre mobile:

- Scanner le QR Code affiché dans le terminal
- Ou choisir une des options d'exécution (Android/iOS/Web)

### Option 2 : Tester directement

```bash
npm start          # Lancer le serveur
# Ou pour Android
npm run android    # Si Android est configuré

# Ou pour iOS (macOS uniquement)
npm run ios

# Ou pour le web
npm run web
```

## 📋 Fonctionnalités implémentées

### ✨ Étapes complétées du TP:

1. ✅ **Structure de base** - Dossiers et fichiers organisés dans `src/pages/`
2. ✅ **Navigation avec React Navigation** - Implémentée avec `createNativeStackNavigator`
3. ✅ **App.js avec navigation** - Configurations des routes et des headers stylisés
4. ✅ **Page Accueil** - Affiche "Bonjour L3 MIAGE!" avec boutons pour naviguer
5. ✅ **Page Ajout** - Formulaire Formik pour ajouter une personne
6. ✅ **Page Liste** - FlatList affichant toutes les personnes sauvegardées
7. ✅ **Page Details** - Affiche les détails d'une personne sélectionnée
8. ✅ **Async Storage** - Sauvegarde des données locales
9. ✅ **Headers stylisés** - Couleur bleu #228CDB appliquée

## 🧪 Tests à effectuer

### Test 1 : Navigation basique

- Lancer l'app
- Vérifier que vous voyez "Bonjour L3 MIAGE!"
- Tester les boutons "Ajout" et "Liste"
- Vérifier les headers en bleu

### Test 2 : Ajouter une personne

- Aller à "Ajout"
- Remplir le formulaire (Nom et Prénom)
- Cliquer "Valider"
- Vous devriez être redirigé vers "Liste"

### Test 3 : Consulter la liste

- Aller à "Liste"
- Vérifier que la personne ajoutée apparaît
- Essayer le refresh (tirer vers le bas)

### Test 4 : Voir les détails

- Cliquer sur une personne dans la liste
- Vérifier les détails affichés
- Tester les boutons de navigation

## 📱 Notes importantes

- Les données sont sauvegardées dans AsyncStorage avec la clé 'pers'
- Chaque personne a un ID unique généré avec `uuid.v4()`
- Les interfaces utilisent les composants react-native-elements
- Le style des headers est défini dans `Stack.Navigator` screenOptions

## 🔧 Dépendances utilisées

- `@react-navigation/native` et `@react-navigation/native-stack` - Navigation
- `@react-native-async-storage/async-storage` - Stockage local
- `formik` - Gestion des formulaires
- `react-native-elements` - Composants UI
- `react-native-uuid` - Génération d'IDs uniques
- `expo-status-bar` - Barre d'état

## ✏️ Commentaires du code

Tous les fichiers contiennent des commentaires en français expliquant:

- La structure de chaque page
- Le fonctionnement des formulaires
- La gestion du stockage local
- La navigation entre les pages
