# 📦 TP 8 – Consommer une API avec React (Fetch & Axios)

## 🎯 Objectif du TP

Ce TP a pour objectif d’apprendre à **consommer une API dans React** en utilisant deux méthodes différentes :

* `fetch()` (méthode native du navigateur)
* `axios` (bibliothèque externe)

Il permet également de :

* Charger des données depuis Internet
* Afficher dynamiquement des listes
* Gérer les états (chargement, erreur)
* Structurer proprement un projet React

---

## 🛠️ Technologies utilisées

* React (Create React App)
* JavaScript (ES6+)
* CSS moderne (Flexbox + Grid)
* Fetch API
* Axios
* API publique (JSONPlaceholder & RandomUser)

---

## 📁 Structure du projet

```
src/
│
├── App.js           # Composant principal
├── FetchData.js     # Récupération avec fetch()
├── AxiosData.js     # Récupération avec axios
├── App.css          # Style de l’application
```

---

## ⚙️ Installation

### 1. Créer le projet

```bash
npx create-react-app tp-api
cd tp-api
```

### 2. Installer axios

```bash
npm install axios
```

### 3. Lancer l’application

```bash
npm start
```

---

## 🔹 Partie 1 : Fetch API

### 📌 Description

Le composant `FetchData.js` utilise `fetch()` pour récupérer des **albums** depuis l’API :

```
https://jsonplaceholder.typicode.com/albums
```

### 🔧 Fonctionnement

* `useEffect()` → lance la requête au chargement
* `fetch()` → récupère les données
* `useState()` → stocke les albums
* `map()` → affiche les résultats

### 📊 Affichage

Chaque album affiche :

* ID de l’album
* Titre
* ID utilisateur

---

## 🔹 Partie 2 : Axios

### 📌 Description

Le composant `AxiosData.js` utilise **axios** pour récupérer des **profils utilisateurs** depuis :

```
https://randomuser.me/api/
```

### 🔧 Fonctionnement

* `axios.get()` → récupère les données
* `response.data.results` → contient les utilisateurs
* `useState()` → stocke les profils
* `map()` → affiche les cartes utilisateurs

### 📊 Affichage

Chaque profil affiche :

* Photo
* Nom
* Email
* Téléphone
* Ville
* Pays

---




---

## 🎨 Design

L’application utilise :

* des cartes modernes
* des couleurs dégradées
* une grille responsive
* des effets hover


https://github.com/user-attachments/assets/55e83896-2335-46e5-a71a-5cce539d7fe5


---

## ⚖️ Différence entre fetch() et axios

| fetch()                      | axios                    |
| ---------------------------- | ------------------------ |
| Intégré au navigateur        | Bibliothèque externe     |
| Plus verbeux                 | Plus simple              |
| Nécessite `response.json()`  | Données déjà accessibles |
| Gestion manuelle des erreurs | Plus automatique         |

---

## 🔐 Aspects légaux

Les données utilisées proviennent d’APIs publiques :

* JSONPlaceholder → données fictives
* RandomUser → profils générés automatiquement

👉 Aucune donnée réelle n’est utilisée → respect de la vie privée.

---

## 🧠 Conclusion

Ce TP m’a permis de :

* Comprendre comment consommer une API avec React
* Manipuler `fetch()` et `axios`
* Gérer les états (loading, error)
* Afficher des données dynamiques avec `map()`
* Améliorer l’interface utilisateur avec du CSS moderne

---

## 🚀 Améliorations possibles

* Ajouter une barre de recherche 🔍
* Filtrer les utilisateurs par pays 🌍
* Ajouter un mode sombre 🌙
* Ajouter une pagination 📄

---
