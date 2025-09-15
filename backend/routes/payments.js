const express = require('express');
const axios = require('axios');
const router = express.Router();

const NOTCHPAY_API = process.env.NOTCHPAY_BASE_URL;
const PRIVATE_KEY = process.env.NOTCHPAY_PRIVATE_KEY;

// Headers pour les requêtes API
const getHeaders = () => ({
    'Authorization': `Bearer ${PRIVATE_KEY}`,
    'Content-Type': 'application/json'
});
const { verifyWebhook } = require('../middleware/webhook');

// Endpoint pour recevoir les webhooks
router.post('/webhook', verifyWebhook, async (req, res) => {
    try {
        const { event, data } = req.body;

        console.log('Webhook reçu:', event, data);

        switch (event) {
            case 'payment.successful':
                // Paiement réussi
                await handleSuccessfulPayment(data);
                break;
            
            case 'payment.failed':
                // Paiement échoué
                await handleFailedPayment(data);
                break;
            
            case 'payment.pending':
                // Paiement en attente
                await handlePendingPayment(data);
                break;
            
            default:
                console.log('Événement non géré:', event);
        }

        res.status(200).json({ message: 'Webhook traité avec succès' });

    } catch (error) {
        console.error('Erreur webhook:', error);
        res.status(500).json({ error: 'Erreur traitement webhook' });
    }
});

// Fonctions de gestion des événements
const handleSuccessfulPayment = async (paymentData) => {
    // Mettre à jour votre base de données
    // Envoyer un email de confirmation
    // Déclencher les actions business
    console.log('Paiement réussi:', paymentData.reference);
};

const handleFailedPayment = async (paymentData) => {
    // Notifier l'utilisateur
    // Logger l'erreur
    console.log('Paiement échoué:', paymentData.reference);
};

const handlePendingPayment = async (paymentData) => {
    // Mettre à jour le statut en attente
    console.log('Paiement en attente:', paymentData.reference);
};


// Initier un paiement
router.post('/initialize', async (req, res) => {
    try {
        const { amount, currency, email, phone, description, callback_url } = req.body;

        const paymentData = {
            amount: amount * 100, // Notch Pay utilise les centimes
            currency: currency || 'XAF', // Franc CFA par défaut
            email,
            phone,
            description,
            callback_url: callback_url || 'https://e2e62159fced.ngrok-free.app/payment/callback',
            cancel_url: 'http://localhost:3000/payment/cancel',
            metadata: {
                custom_id: `payment_${Date.now()}`,
                user_id: req.body.user_id
            }
        };

        const response = await axios.post(
            `${NOTCHPAY_API}/payments/initialize`,
            paymentData,
            { headers: getHeaders() }
        );

        res.json({
            success: true,
            data: response.data
        });

    } catch (error) {
        console.error('Erreur initialisation paiement:', error.response?.data || error.message);
        res.status(400).json({
            success: false,
            message: 'Erreur lors de l\'initialisation du paiement',
            error: error.response?.data || error.message
        });
    }
});

// Vérifier le statut d'un paiement
router.get('/verify/:reference', async (req, res) => {
    try {
        const { reference } = req.params;

        const response = await axios.get(
            `${NOTCHPAY_API}/payments/${reference}/verify`,
            { headers: getHeaders() }
        );

        res.json({
            success: true,
            data: response.data
        });

    } catch (error) {
        console.error('Erreur vérification paiement:', error.response?.data || error.message);
        res.status(400).json({
            success: false,
            message: 'Erreur lors de la vérification',
            error: error.response?.data || error.message
        });
    }
});

// Lister les méthodes de paiement disponibles
router.get('/methods', async (req, res) => {
    try {
        const response = await axios.get(
            `${NOTCHPAY_API}/payments/methods`,
            { headers: getHeaders() }
        );

        res.json({
            success: true,
            data: response.data
        });

    } catch (error) {
        console.error('Erreur méthodes paiement:', error.response?.data || error.message);
        res.status(400).json({
            success: false,
            message: 'Erreur lors de la récupération des méthodes',
            error: error.response?.data || error.message
        });
    }
});


module.exports = router;
