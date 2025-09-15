import React from 'react';
import { CheckCircle } from 'lucide-react';

function SuccessPage() {
  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center p-4 font-[Inter] text-gray-200">
      <div className="max-w-md w-full mx-auto text-center bg-gray-800/80 p-8 rounded-3xl shadow-2xl border border-gray-700">
        <div className="flex justify-center mb-6">
          <CheckCircle size={64} className="text-green-500" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">Paiement Réussi !</h1>
        <p className="text-gray-400 mb-6">
          Merci pour votre achat. Votre transaction a été traitée avec succès.
        </p>
        <a 
          href="/" 
          className="inline-block px-8 py-3 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-lg font-semibold hover:opacity-90 transition transform hover:scale-105"
        >
          Retourner à l'accueil
        </a>
      </div>
    </div>
  );
}

export default SuccessPage;
