import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import paymentService from '../services/paymentService';

const PaymentCallback = () => {
    const [searchParams] = useSearchParams();
    const [paymentStatus, setPaymentStatus] = useState('loading');
    const [paymentData, setPaymentData] = useState(null);
    
    useEffect(() => {
        const reference = searchParams.get('reference');
        const status = searchParams.get('status');
        
        if (reference) {
            verifyPayment(reference);
        } else if (status === 'cancelled') {
            setPaymentStatus('cancelled');
        }
    }, [searchParams]);

    const verifyPayment = async (reference) => {
        try {
            const response = await paymentService.verifyPayment(reference);
            
            if (response.success) {
                setPaymentData(response.data);
                setPaymentStatus(response.data.status); // 'successful', 'failed', 'pending'
            } else {
                setPaymentStatus('error');
            }
        } catch (error) {
            console.error('Erreur vérification:', error);
            setPaymentStatus('error');
        }
    };

    const renderStatus = () => {
        switch (paymentStatus) {
            case 'loading':
                return (
                    <div className="status-loading">
                        <h3>Vérification du paiement...</h3>
                        <p>Veuillez patienter</p>
                    </div>
                );

            case 'successful':
                return (
                    <div className="status-success" style={{color: 'green'}}>
                        <h3>✅ Paiement réussi !</h3>
                        <p>Référence: {paymentData?.reference}</p>
                        <p>Montant: {paymentData?.amount / 100} {paymentData?.currency}</p>
                        <button onClick={() => window.location.href = '/'}>
                            Retour à l'accueil
                        </button>
                    </div>
                );

            case 'failed':
                return (
                    <div className="status-failed" style={{color: 'red'}}>
                        <h3>❌ Paiement échoué</h3>
                        <p>Le paiement n'a pas pu être traité.</p>
                        <button onClick={() => window.location.href = '/checkout'}>
                            Réessayer
                        </button>
                    </div>
                );

            case 'pending':
                return (
                    <div className="status-pending" style={{color: 'orange'}}>
                        <h3>⏳ Paiement en attente</h3>
                        <p>Votre paiement est en cours de traitement.</p>
                        <button onClick={() => window.location.reload()}>
                            Actualiser
                        </button>
                    </div>
                );

            case 'cancelled':
                return (
                    <div className="status-cancelled">
                        <h3>Paiement annulé</h3>
                        <p>Vous avez annulé le paiement.</p>
                        <button onClick={() => window.location.href = '/checkout'}>
                            Réessayer
                        </button>
                    </div>
                );

            default:
                return (
                    <div className="status-error" style={{color: 'red'}}>
                        <h3>Erreur</h3>
                        <p>Une erreur s'est produite lors de la vérification.</p>
                        <button onClick={() => window.location.href = '/checkout'}>
                            Retour
                        </button>
                    </div>
                );
        }
    };

    return (
        <div className="payment-callback">
            {renderStatus()}
        </div>
    );
};

export default PaymentCallback;
