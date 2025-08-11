"use client";
import React, { useState } from 'react';
import { useRouter } from "next/navigation";
import { utilisateurs } from '@/data/utilisateur';
import "../globals.css"

export default function Inscription() {
  const navigate = useRouter();

  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [age, setAge] = useState("");
  const [email, setMail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [adresse, setAdresse] = useState("");
  const [motsp, setPass] = useState("");

  const [prof, setProf] = useState("");
  const [rols, setRols] = useState("etudiant");
  const [sexe, setSexe] = useState("masculin");

  const verification = (e: React.FormEvent) => {
    e.preventDefault();
      
  
  };
  
const PushData = async (e: React.FormEvent) => {
  e.preventDefault();
    if (!nom || !prenom || !email || !adresse || !motsp || !age || !telephone || !sexe) {
    alert("Veuillez remplir tous les champs.");
    return;
  }

  const data = {
    nom,
    prenom,
    email,
    adresse,
    motsp,
    age,
    telephone,
    sexe
  };

  console.log(data)
  try {
    const response = await fetch("http://localhost/api/inscription.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await response.json();
    if (result.success) {
        alert("Inscription réussie !");
       navigate.push(`/etudiant?nom=${encodeURIComponent(prenom)}`);
      // reset des champs si tu veux
    } else {
      alert("Erreur : " + result.message);
    }
  } catch (error) {
    console.error("Erreur lors de l'envoi :", error);
    alert("Erreur de connexion au serveur");
  }

};


  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-300">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-lg">
        <h2 className="text-2xl font-bold mb-6 text-center">Inscription</h2>

        <form onSubmit={PushData}>
          {/* Nom & Prénom */}
          <div className="flex gap-4">
            <div className="w-1/2">
              <label className="block text-sm font-medium mb-1">Nom</label>
              <input
                type="text"
                onChange={(e) => setNom(e.target.value)}
                className="w-full px-4 py-2 mb-4 border border-gray-300 rounded-md"
                placeholder="Votre nom"
              />
            </div>
            <div className="w-1/2">
              <label className="block text-sm font-medium mb-1">Prénom</label>
              <input
                type="text"
                onChange={(e) => setPrenom(e.target.value)}
                className="w-full px-4 py-2 mb-4 border border-gray-300 rounded-md"
                placeholder="Votre prénom"
              />
            </div>
          </div>

          {/* Sexe */}
          <div className="flex items-center space-x-4 mb-6">
            <label className="flex items-center space-x-2">
              <input
                type="radio"
                name="rolee"
                value="masculin"
                checked={sexe === "masculin"}
                onChange={() => setSexe("masculin")}
                className="form-radio text-blue-600"
              />
              <span>Homme</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="radio"
                name="rolee"
                value="feminin"
                checked={sexe === "feminin"}
                onChange={() => setSexe("feminin")}
                className="form-radio text-blue-600"
              />
              <span>Femme</span>
            </label>
          </div>

          {/* Âge */}
          <label className="block text-sm font-medium mb-1">Âge</label>
          <input
            type="number"
            min={1}
            onChange={(e) => setAge(e.target.value)}
            className="w-full px-4 py-2 mb-4 border border-gray-300 rounded-md"
            placeholder="Votre âge"
          />

          {/* Email */}
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            onChange={(e) => setMail(e.target.value)}
            className="w-full px-4 py-2 mb-4 border border-gray-300 rounded-md"
            placeholder="Adresse email"
          />

          {/* Téléphone */}
          <label className="block text-sm font-medium mb-1">Téléphone</label>
          <input
            type="tel"
            onChange={(e) => setTelephone(e.target.value)}
            className="w-full px-4 py-2 mb-4 border border-gray-300 rounded-md"
            placeholder="Numéro de téléphone"
          />

          {/* Adresse */}
          <label className="block text-sm font-medium mb-1">Adresse</label>
          <input
            type="text"
            onChange={(e) => setAdresse(e.target.value)}
            className="w-full px-4 py-2 mb-4 border border-gray-300 rounded-md"
            placeholder="Votre adresse"
          />

          {/* Mot de passe */}
          <label className="block text-sm font-medium mb-1">Mot de passe</label>
          <input
            type="password"
            onChange={(e) => setPass(e.target.value)}
            className="w-full px-4 py-2 mb-4 border border-gray-300 rounded-md"
            placeholder="Mot de passe"
          />

          {/* Rôle */}
          {/* <div className="flex items-center space-x-4 mb-6">
            <label className="flex items-center space-x-2">
              <input
                type="radio"
                name="rols"
                value="etudiant"
                checked={rols === "etudiant"}
                onChange={() => setRols("etudiant")}
                className="form-radio text-blue-600"
              />
              <span>Étudiant</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="radio"
                name="rols"
                value="professeur"
                checked={rols === "professeur"}
                onChange={() => setRols("professeur")}
                className="form-radio text-blue-600"
              />
              <span>Professeur</span>
            </label>
          </div>
            */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
          > 
            S'inscrire
          </button>
        </form>
      </div>
    </div>
  );
}
