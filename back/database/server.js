// On importe Express et la bibliothèque mysql2
const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');

// Import du contrôleur postclient
const postClientController = require('../controllers/postclient');

// Création de l'application Express
const app = express();
const port = 3000;

// Middleware pour analyser les corps de requête JSON
app.use(bodyParser.json());

// Middleware pour gérer les requêtes CORS (Cross-Origin Resource Sharing)
// Ceci est nécessaire pour que le frontend puisse communiquer avec le backend
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*'); // Permet toutes les origines
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    next();
});


// Créez une connexion à votre base de données MySQL
// REMPLACEZ LES VALEURS CI-DESSOUS
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'lien_paiement' // Remplacez si le nom de votre BDD est différent
});

// Essayez de vous connecter
connection.connect(error => {
  if (error) {
    console.error('Échec de la connexion à la base de données MySQL :', error.message);
    return;
  }
  
  console.log('Connexion à la base de données MySQL réussie !');

//   // Une route simple pour vérifier que le serveur fonctionne
//   app.get('/', (req, res) => {
//     res.send('Bonjour depuis le serveur back-end, connecté à MySQL !');
//   });

  
  // Utilise le contrôleur pour gérer la route POST /clients
  app.post('/clients', postClientController(connection));

  // Lancer le serveur et écouter les requêtes sur le port spécifié
  app.listen(port, () => {
    console.log(`Le serveur back-end écoute sur le port ${port}`);
  });
});
// ```
// eof
// ---
// ### Explication
// * **`mysql.createConnection(...)`** : Cette ligne crée la configuration de votre connexion à la base de données. Vous devez obligatoirement remplacer les valeurs pour `user`, `password` et `database` par les vôtres.
// * **`connection.connect()`** : Cette fonction tente d'établir la connexion. Si une erreur survient, elle est affichée dans la console. Si la connexion est un succès, le serveur Express est lancé.

// ### Lancer le serveur
// Pour tester si la connexion fonctionne, assurez-vous que votre serveur MySQL est démarré, puis lancez le serveur Node.js avec la commande suivante :

// ```bash
// node server.js
