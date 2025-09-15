import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const paymentService = {
    // Initialiser un paiement
    initializePayment: async (paymentData) => {
        try {
            const response = await axios.post(`${API_BASE_URL}/payments/initialize`, paymentData);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Erreur initialisation paiement');
        }
    },

    // Vérifier un paiement
    verifyPayment: async (reference) => {
        try {
            const response = await axios.get(`${API_BASE_URL}/payments/verify/${reference}`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Erreur vérification paiement');
        }
    },

    // Obtenir les méthodes de paiement
    getPaymentMethods: async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/payments/methods`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Erreur récupération méthodes');
        }
    }
};

export default paymentService;
