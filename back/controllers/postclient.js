// controllers/postclient.js

/**
 * Fonction pour gérer l'insertion d'un nouveau client dans la base de données.
 * @param {object} connection - L'objet de connexion à la base de données MySQL.
 * @returns {function} Le middleware Express qui gère la requête POST.
 */
const express = require('express');
const postClientController = require('../database/server');

module.exports = (connection) => {
  return (req, res) => {
    // Récupère les données du corps de la requête
    const { nom, prenom, mail, ville, num1, num2, methodePaiement } = req.body;

    // Requête SQL pour insérer les données dans la table 'clients'
    const sql = `
      INSERT INTO clients (nom, prenom, mail, ville, num1, num2, methodePaiement)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    const values = [nom, prenom, mail, ville, num1, num2, methodePaiement];

    connection.query(sql, values, (err, result) => {
      if (err) {
        console.error('Erreur lors de l\'insertion des données :', err);
        return res.status(500).json({ success: false, message: 'Échec de l\'enregistrement des données.' });
      }

      console.log('Données client insérées avec succès ! ID:', result.insertId);
      res.status(200).json({ success: true, message: 'Données enregistrées avec succès.', id: result.insertId });
    });
  };
};
