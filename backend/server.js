const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

// Import du contrôleur postclient
const postClientController = require('./controllers/postclient');

// Création de l'application Express
const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(bodyParser.json());
app.use(cors());

// Connexion MySQL
const connection = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'lien_paiement'
});

connection.connect(error => {
  if (error) {
    console.error('Échec de la connexion à MySQL :', error.message);
    return;
  }
  console.log('✅ Connexion MySQL réussie !');

  // Routes
  app.post('/clients', postClientController(connection));
  app.use('/api/payments', require('./routes/payments'));

  // Lancer le serveur
  app.listen(port, () => {
    console.log(`🚀 Serveur lancé sur http://localhost:${port}`);
  });
});
