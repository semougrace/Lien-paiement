import { useState } from 'react'
import { User, Mail, MapPin, Phone, Wallet, CreditCard } from "lucide-react";
import './App.css'

export default function App() {
  const [client, setClient] = useState({
    nom: "",
    prenom: "",
    mail: "",
    ville: "",
    num1: "",
    num2: "",
    methodePaiement: ""
  });

  const [modal, setModal] = useState({ isVisible: false, message: "" });

  const handleChange = (e) => {
    setClient({ ...client, [e.target.name]: e.target.value });
  };

  const handlePaymentMethod = (method) => {
    setClient({ ...client, methodePaiement: method });
  };

  const showModal = (message) => {
    setModal({ isVisible: true, message: message });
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
      const response = await fetch('http://localhost:3000/clients', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(client),
      });
      
      const result = await response.json();

      if (response.ok) {
        showModal("✅ Données enregistrées avec succès !");
        console.log("Client ajouté à la base de données :", result);
      } else {
        showModal("❌ Erreur lors de l'enregistrement des données.");
        console.error("Erreur du serveur :", result.message);
      }
    } catch (error) {
      console.error("Erreur de connexion au serveur :", error);
      showModal("❌ Erreur de connexion au serveur. Assurez-vous que le serveur est lancé.");
    }
  };

  const handleSendPayment = () => {
    if (!client.methodePaiement) {
      showModal("⚠️ Veuillez sélectionner une méthode de paiement");
      return;
    }
    showModal(`💸 Transfert de 2500F via ${client.methodePaiement} en cours...`);
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4 font-[Inter] text-gray-200">
      <div className="max-w-2xl w-full mx-auto">
        {/* Header */}
        <div className="text-center mb-8 pt-6">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-500 to-purple-500 bg-clip-text text-transparent mb-2">
            💎 Formulaire Client Premium
          </h1>
          <p className="text-gray-400 text-lg">Remplissez vos informations et choisissez votre mode de paiement</p>
        </div>

        <div className="bg-gray-800/80 backdrop-blur-lg p-8 rounded-3xl shadow-2xl border border-gray-700">
          <div className="space-y-6">
            {/* Informations personnelles */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Nom */}
              <div className="group">
                <label className="block text-sm font-medium text-gray-300 mb-2">Nom</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-indigo-400" />
                  </div>
                  <input
                    type="text"
                    name="nom"
                    placeholder="Votre nom"
                    value={client.nom}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-gray-700 text-white border-2 border-gray-600 rounded-xl focus:border-indigo-400 focus:ring-4 focus:ring-indigo-200 transition-all duration-300 outline-none group-hover:border-indigo-400 placeholder:text-gray-400"
                    required
                  />
                </div>
              </div>

              {/* Prénom */}
              <div className="group">
                <label className="block text-sm font-medium text-gray-300 mb-2">Prénom</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-indigo-400" />
                  </div>
                  <input
                    type="text"
                    name="prenom"
                    placeholder="Votre prénom"
                    value={client.prenom}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-gray-700 text-white border-2 border-gray-600 rounded-xl focus:border-indigo-400 focus:ring-4 focus:ring-indigo-200 transition-all duration-300 outline-none group-hover:border-indigo-400 placeholder:text-gray-400"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="group">
              <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-indigo-400" />
                </div>
                <input
                  type="email"
                  name="mail"
                  placeholder="votre.email@exemple.com"
                  value={client.mail}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-gray-700 text-white border-2 border-gray-600 rounded-xl focus:border-indigo-400 focus:ring-4 focus:ring-indigo-200 transition-all duration-300 outline-none group-hover:border-indigo-400 placeholder:text-gray-400"
                  required
                />
              </div>
            </div>

            {/* Ville */}
            <div className="group">
              <label className="block text-sm font-medium text-gray-300 mb-2">Ville</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MapPin className="h-5 w-5 text-indigo-400" />
                </div>
                <input
                  type="text"
                  name="ville"
                  placeholder="Votre ville"
                  value={client.ville}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-gray-700 text-white border-2 border-gray-600 rounded-xl focus:border-indigo-400 focus:ring-4 focus:ring-indigo-200 transition-all duration-300 outline-none group-hover:border-indigo-400 placeholder:text-gray-400"
                  required
                />
              </div>
            </div>

            {/* Numéros de téléphone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="group">
                <label className="block text-sm font-medium text-gray-300 mb-2">Numéro MTN</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Phone className="h-5 w-5 text-indigo-400" />
                  </div>
                  <input
                    type="tel"
                    name="num1"
                    placeholder="6XX XX XX XX"
                    value={client.num1}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-gray-700 text-white border-2 border-gray-600 rounded-xl focus:border-indigo-400 focus:ring-4 focus:ring-indigo-200 transition-all duration-300 outline-none group-hover:border-indigo-400 placeholder:text-gray-400"
                    required
                  />
                </div>
              </div>

              <div className="group">
                <label className="block text-sm font-medium text-gray-300 mb-2">Numéro Orange</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Phone className="h-5 w-5 text-indigo-400" />
                  </div>
                  <input
                    type="tel"
                    name="num2"
                    placeholder="6XX XX XX XX (optionnel)"
                    value={client.num2}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-gray-700 text-white border-2 border-gray-600 rounded-xl focus:border-indigo-400 focus:ring-4 focus:ring-indigo-200 transition-all duration-300 outline-none group-hover:border-indigo-400 placeholder:text-gray-400"
                  />
                </div>
              </div>
            </div>

            {/* Section Paiement */}
            <div className="border-t border-gray-700 pt-6 mt-8">
              <h3 className="text-xl font-bold text-gray-200 mb-6 flex items-center">
                <Wallet className="mr-2 text-indigo-400" />
                Mode de paiement - 2500 F
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {/* Orange Money */}
                <button
                  type="button"
                  onClick={() => handlePaymentMethod("Orange Money")}
                  className={`p-6 rounded-2xl border-2 transition-all duration-300 transform hover:scale-105 ${
                    client.methodePaiement === "Orange Money"
                      ? "border-orange-500 bg-orange-900 shadow-lg text-white"
                      : "border-gray-700 hover:border-orange-500"
                  }`}
                >
                  <div className="flex items-center justify-center mb-3">
                    <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                      OM
                    </div>
                  </div>
                </button>

                {/* MTN Money */}
                <button
                  type="button"
                  onClick={() => handlePaymentMethod("MTN Money")}
                  className={`p-6 rounded-2xl border-2 transition-all duration-300 transform hover:scale-105 ${
                    client.methodePaiement === "MTN Money"
                      ? "border-yellow-500 bg-yellow-900 shadow-lg text-white"
                      : "border-gray-700 hover:border-yellow-500"
                  }`}
                >
                  <div className="flex items-center justify-center mb-3">
                    <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                      MTN
                    </div>
                  </div>
                </button>
              </div>

              {client.methodePaiement && (
                <div className="bg-green-900 border border-green-700 rounded-xl p-4 mb-6">
                  <div className="flex items-center text-green-300">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    <span className="font-medium">Méthode sélectionnée: {client.methodePaiement}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Bouton Enregistrer */}
            <button
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center mb-4"
            >
              <User className="mr-2" />
              💾 Enregistrer
            </button>
          </div>

          {/* Bouton Envoyer séparé */}
          <div className="mt-8 pt-6 border-t border-gray-700">
            <button
              onClick={handleSendPayment}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-5 rounded-2xl font-bold text-xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center"
            >
              <CreditCard className="mr-3 h-6 w-6" />
              🚀 ENVOYER LE PAIEMENT (2500 F)
            </button>

            <p className="text-center text-sm text-gray-400 mt-3">
              💡 Assurez-vous d'avoir sélectionné une méthode de paiement
            </p>
          </div>
        </div>

        {modal.isVisible && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-gray-800 rounded-lg p-6 shadow-xl max-w-sm w-full text-center border-2 border-gray-700">
              <p className="text-lg font-semibold text-white">{modal.message}</p>
              <button onClick={closeModal} className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors duration-200">OK</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}




// export default function App() {
//   const [client, setClient] = useState({
//     nom: "",
//     prenom: "",
//     mail: "",
//     ville: "",
//     num1: "",
//     num2: "",
//     methodePaiement: ""
//   });

//   const [modal, setModal] = useState({ isVisible: false, message: "" });
//   const [isNotchPayReady, setIsNotchPayReady] = useState(false);

//   // Charge le script NotchPay dynamiquement
//   useEffect(() => {
//     const script = document.createElement("script");
//     script.src = "https://checkout.notchpay.co/notchpay.js";
//     script.onload = () => {
//       setIsNotchPayReady(true);
//       console.log("NotchPay script chargé avec succès.");
//     };
//     script.onerror = () => {
//       console.error("Erreur de chargement du script NotchPay.");
//     };
//     document.body.appendChild(script);

//     return () => {
//       document.body.removeChild(script);
//     };
//   }, []);

//   const handleChange = (e) => {
//     setClient({ ...client, [e.target.name]: e.target.value });
//   };

//   const handlePaymentMethod = (method) => {
//     setClient({ ...client, methodePaiement: method });
//   };

//   const showModal = (message) => {
//     setModal({ isVisible: true, message: message });
//   };

//   const closeModal = () => {
//     setModal({ isVisible: false, message: "" });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!client.nom || !client.prenom || !client.mail || !client.ville || !client.num1) {
//       showModal("⚠️ Veuillez remplir tous les champs obligatoires.");
//       return;
//     }

//     try {
//       const response = await fetch('http://localhost:3000/clients', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(client),
//       });
      
//       const result = await response.json();

//       if (response.ok) {
//         showModal("✅ Données enregistrées avec succès !");
//         console.log("Client ajouté à la base de données :", result);
//       } else {
//         showModal("❌ Erreur lors de l'enregistrement des données.");
//         console.error("Erreur du serveur :", result.message);
//       }
//     } catch (error) {
//       console.error("Erreur de connexion au serveur :", error);
//       showModal("❌ Erreur de connexion au serveur. Assurez-vous que le serveur est lancé.");
//     }
//   };

//   const handleSendPayment = () => {
//     if (!isNotchPayReady) {
//       showModal("⚠️ Le service de paiement n'est pas prêt. Veuillez réessayer dans quelques instants.");
//       return;
//     }
//     if (!client.mail) {
//         showModal("⚠️ Veuillez d'abord remplir votre adresse e-mail pour le paiement.");
//         return;
//     }
//     const transactionId = crypto.randomUUID(); // Génère un identifiant de transaction unique
//     const paymentData = {
//         amount: 2500,
//         currency: "XAF",
//         email: client.mail,
//         phone: client.num1 || client.num2,
//         key: "votre_cle_publique_ici", // REMPLACEZ PAR VOTRE CLÉ PUBLIQUE NOTCHPAY
//         description: "Paiement pour Formulaire Client Premium",
//         callback: (response) => {
//             console.log("Réponse de NotchPay :", response);
//             if (response.transaction) {
//                 if (response.transaction.status === "success") {
//                     showModal(`✅ Paiement réussi ! ID de transaction: ${response.transaction.reference}`);
//                 } else {
//                     showModal(`❌ Échec du paiement. Statut: ${response.transaction.status}`);
//                 }
//             }
//         },
//         onClose: () => {
//             console.log("Fenêtre de paiement fermée par l'utilisateur.");
//         }
//     };

//     NotchPay.Checkout(paymentData);
//   };
