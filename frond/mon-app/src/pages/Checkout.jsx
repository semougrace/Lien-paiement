import React, { useState } from 'react';
import PaymentForm from '../components/PaymentForm';

const Checkout = () => {
    const [amount] = useState(10000); // Exemple: 10,000 XAF
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handlePaymentSuccess = (data) => {
        setSuccess('Paiement initié avec succès !');
        setError('');
    };

    const handlePaymentError = (errorMessage) => {
        setError(errorMessage);
        setSuccess('');
    };

    return (
        <div className="checkout-page">
            <h2>Finaliser votre commande</h2>

            {error && (
                <div className="error-message" style={{color: 'red', marginBottom: '10px'}}>
                    {error}
                </div>
            )}
            
            {success && (
                <div className="success-message" style={{color: 'green', marginBottom: '10px'}}>
                    {success}
                </div>
            )}

            <PaymentForm
                amount={amount}
                onSuccess={handlePaymentSuccess}
                onError={handlePaymentError}
            />
        </div>
    );
};

export default Checkout;
