import React, { useState, useEffect } from "react";
import { User, Mail, MapPin, Phone, Wallet, CreditCard } from "lucide-react";

// Champ de saisie réutilisable avec un design mis à jour
function InputField({ icon, label, type = "text", name, value, onChange }) {
  return (
    <div className="relative">
      <label className="block text-sm font-medium text-gray-300 mb-1">
        {label}
      </label>
      <div className="flex items-center bg-gray-700/70 px-3 py-2 rounded-lg border border-gray-600 focus-within:border-orange-500">
        <span className="text-gray-400 mr-2">{icon}</span>
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          className="bg-transparent w-full focus:outline-none text-gray-200 placeholder-gray-500"
          placeholder={`Entrez votre ${label.toLowerCase()}`}
        />
      </div>
    </div>
  );
}

// Formulaire de paiement principal
function PaymentForm({ amount, onSuccess, onError }) {
  const [client, setClient] = useState({
    nom: "",
    prenom: "",
    mail: "",
    ville: "",
    num1: "",
    num2: "",
    methodePaiement: "mtn_momo",
  });

  const [modal, setModal] = useState({ isVisible: false, message: "" });
  const [loading, setLoading] = useState(false);
  const [isScriptLoaded, setIsScriptLoaded] = useState(false);

  useEffect(() => {
    // Charge dynamiquement le script NotchPay
    const script = document.createElement("script");
    script.src = "https://checkout.notchpay.co/notchpay.js";
    script.async = true;
    script.onload = () => {
      if (typeof window.NotchPay !== 'undefined') {
        setIsScriptLoaded(true);
      } else {
        console.error("NotchPay script loaded, but NotchPay object is not available.");
      }
    };
    script.onerror = () => {
      console.error("Failed to load NotchPay script.");
    };
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleChange = (e) => {
    setClient({ ...client, [e.target.name]: e.target.value });
  };

  const handlePaymentMethod = (method) => {
    setClient({ ...client, methodePaiement: method });
  };

  const showModal = (message) => {
    setModal({ isVisible: true, message });
  };

  const closeModal = () => {
    setModal({ isVisible: false, message: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!client.nom || !client.prenom || !client.mail || !client.ville || !client.num1) {
      showModal("⚠️ Veuillez remplir tous les champs obligatoires.");
      return;
    }

    try {
      // 🚨 ACTION REQUISE : Remplacez par l'URL de votre propre backend pour enregistrer les clients.
      const response = await fetch("http://localhost:5000/clients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(client),
      });

      const result = await response.json();

      if (response.ok) {
        showModal("✅ Données client enregistrées !");
        console.log("Client ajouté à la base de données :", result);
      } else {
        showModal("❌ Erreur lors de l'enregistrement.");
        console.error("Erreur du serveur :", result.message);
      }
    } catch (error) {
      console.error("Erreur serveur :", error);
      showModal("❌ Connexion au serveur échouée.");
    }
  };

  const handleSendPayment = () => {
    if (!client.methodePaiement) {
      onError("⚠️ Veuillez sélectionner une méthode de paiement");
      return;
    }

    setLoading(true);

    try {
      // 🚨 ACTION REQUISE : Remplacez 'votre_cle_publique_ici' par votre vraie clé publique NotchPay.
      const NOTCHPAY_PUBLIC_KEY = 'votre_cle_publique_ici';
      
      if (NOTCHPAY_PUBLIC_KEY === 'votre_cle_publique_ici' || typeof window.NotchPay === 'undefined') {
          onError("❌ Veuillez configurer votre clé publique NotchPay et vérifier la connexion.");
          setLoading(false);
          return;
      }

      // Initialisation du gestionnaire de paiement de NotchPay
      const handler = NotchPay.initialize({
        key: pk_test.zzkiD1OTqMdjlOP0Yyl7GNiScQ0iUahZaYM7gD652EJAvkqtRxnRGQNxqMF4WbqXnkZbJjo974oZwFsLrYKH0Wi00q0D2wUkPmgEK2V6kID1Aq3MsUn18XEeni9dF,
        amount: amount, 
        currency: "XAF",
        phone: client.num1,
        email: client.mail,
        
        // 🚨 ACTION REQUISE : Remplacez par votre URL de redirection (page de confirmation de paiement).
        redirect_url: "http://localhost:3000/success",

        // 🚨 ACTION REQUISE : Remplacez par votre URL de webhook publique (celle de ngrok).
        callback_url: "https://e2e62159fced.ngrok-free.app/notchpay-callback",

        // Optionnel : URL de redirection en cas d'annulation.
        cancel_url: "http://localhost:3000/cancel",
      });

      // Ouvre la fenêtre de paiement NotchPay
      handler.open();
      setLoading(false);
      onSuccess("Paiement initié avec succès !");

    } catch (err) {
      onError("❌ Erreur lors de l'initialisation du paiement.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4 font-[Inter] text-gray-200">
      <div className="max-w-2xl w-full mx-auto">
        <div className="bg-gray-800/80 p-8 rounded-3xl shadow-2xl border border-gray-700">
          {/* --- Formulaire --- */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Nom / Prénom */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField icon={<User />} label="Nom" name="nom" value={client.nom} onChange={handleChange} />
              <InputField icon={<User />} label="Prénom" name="prenom" value={client.prenom} onChange={handleChange} />
            </div>

            {/* Email */}
            <InputField icon={<Mail />} label="Email" type="email" name="mail" value={client.mail} onChange={handleChange} />

            {/* Ville */}
            <InputField icon={<MapPin />} label="Ville" name="ville" value={client.ville} onChange={handleChange} />

            {/* Téléphones */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField icon={<Phone />} label="Numéro MTN" name="num1" value={client.num1} onChange={handleChange} />
              <InputField icon={<Phone />} label="Numéro Orange" name="num2" value={client.num2} onChange={handleChange} />
            </div>

            {/* Méthodes de paiement */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Méthode de Paiement</label>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => handlePaymentMethod("mtn_momo")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${
                    client.methodePaiement === "mtn_momo" ? "bg-orange-500 text-white border-orange-500" : "bg-gray-700/60 text-gray-300 border-gray-600"
                  }`}
                >
                  <Wallet size={18} /> MTN MoMo
                </button>
                <button
                  type="button"
                  onClick={() => handlePaymentMethod("orange_money")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${
                    client.methodePaiement === "orange_money" ? "bg-orange-500 text-white border-orange-500" : "bg-gray-700/60 text-gray-300 border-gray-600"
                  }`}
                >
                  <Wallet size={18} /> Orange Money
                </button>
                <button
                  type="button"
                  onClick={() => handlePaymentMethod("card")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${
                    client.methodePaiement === "card" ? "bg-orange-500 text-white border-orange-500" : "bg-gray-700/60 text-gray-300 border-gray-600"
                  }`}
                >
                  <CreditCard size={18} /> Carte Bancaire
                </button>
              </div>
            </div>

            {/* Boutons */}
            <div className="flex gap-4">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-orange-500 to-purple-500 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition"
              >
                Enregistrer Client
              </button>
              <button
                type="button"
                onClick={handleSendPayment}
                disabled={loading || !isScriptLoaded}
                className={`flex-1 text-white py-3 rounded-lg font-semibold transition ${loading || !isScriptLoaded ? 'bg-gray-500' : 'bg-green-600 hover:bg-green-700'}`}
              >
                {loading ? "🔄 Paiement..." : `💳 Payer ${amount} F`}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Modal */}
      {modal.isVisible && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-gray-800 p-6 rounded-lg shadow-xl text-center max-w-sm w-full">
            <p className="text-lg text-gray-200">{modal.message}</p>
            <button
              onClick={closeModal}
              className="mt-4 px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// Le composant principal de l'application
export default PaymentForm;
