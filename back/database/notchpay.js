const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();
const PORT = 3001;
const NOTCHPAY_SECRET_KEY = 'sk_test.WIqIEkyIvNIPCZvg2KA6FkzqHK3cVgUgmL1akoc5vkp4kEnI00gWzPplD8QvoQ1N8AlUeD8lCCACjVRvMbmPndrOaKbHBFhMyBA8wdXyYlGb3fbCRV6ATGPaQOjeA'; // REMPLACEZ PAR VOTRE CLÉ SECRÈTE NOTCHPAY
const NOTCHPAY_API_BASE_URL = 'https://api.notchpay.co/payments';

// Middleware pour parser les corps de requêtes JSON
app.use(bodyParser.json());

// Endpoint pour recevoir le callback de NotchPay
app.post('/notchpay-callback', async (req, res) => {
    // Vérifie si la clé secrète fournie par NotchPay est correcte
    const providedSignature = req.headers['x-notchpay-signature'];
    if (!providedSignature || providedSignature !== NOTCHPAY_SECRET_KEY) {
        console.error('Signature non valide. Requête non autorisée.');
        return res.status(403).json({ success: false, message: 'Forbidden' });
    }

    const { event, data } = req.body;

    if (event === 'payment.success') {
        const { reference } = data;

        console.log(`Webhook de succès de paiement reçu pour la référence : ${reference}`);

        try {
            // Étape de vérification : appeler l'API de NotchPay pour confirmer la transaction
            const response = await axios.get(`${NOTCHPAY_API_BASE_URL}/${reference}`, {
                headers: {
                    Authorization: `Bearer ${NOTCHPAY_SECRET_KEY}`
                }
            });

            const transaction = response.data.transaction;

            if (transaction && transaction.status === 'success') {
                // La transaction est vérifiée avec succès.
                console.log(`Transaction ${reference} vérifiée. Paiement de ${transaction.amount} ${transaction.currency} reçu.`);
                
                // *** LOGIQUE DE TRAITEMENT DE COMMANDE ICI ***
                // 1. Mettre à jour la base de données (e.g., marquer le client comme "payé").
                // 2. Envoyer un e-mail de confirmation.
                // 3. Fournir l'accès au service/produit.
                res.status(200).json({ success: true, message: 'Callback received and verified.' });

            } else {
                // La transaction n'a pas un statut de "succès"
                console.error(`La transaction ${reference} a un statut non valide : ${transaction.status}`);
                res.status(400).json({ success: false, message: 'Invalid transaction status.' });
            }

        } catch (error) {
            console.error('Erreur lors de la vérification de la transaction:', error.response ? error.response.data : error.message);
            res.status(500).json({ success: false, message: 'Internal server error during verification.' });
        }

    } else {
        // Gérer d'autres événements de webhook si nécessaire (e.g., échec de paiement)
        console.log(`Événement de webhook non géré : ${event}`);
        res.status(200).json({ success: true, message: `Event ${event} received, but not handled.` });
    }
});

// Lance le serveur
app.listen(PORT, () => {
    console.log(`Serveur NotchPay écoutant sur le port ${PORT}`);
});
