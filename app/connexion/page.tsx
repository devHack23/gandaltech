"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { utilisateurs } from "@/data/utilisateur";
import "../globals.css"

export default function Connexion() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [role, setRole] = useState("etudiant");

  const verification = (e) => {
    e.preventDefault();

    // Simple vérification (exemple)
    if (!email || !motDePasse) {
      alert("Veuillez remplir tous les champs.");
      return;
    }

    // Redirection selon le rôl
      utilisateurs.map(user=>{
          if(user.email==email && user.motDePasse==motDePasse){
            if(user.role==="etudiant"){
                router.push("/etudiant");
            }
            else{
              router.push("/professeur")
            }
           if(email==="mamadou.diallo@example.com" && motDePasse==="mdp1234"){
            router.push("/admin")
           }
          }
          
      });
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-300">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-sm" >
        <h2 className="text-2xl font-bold mb-6 text-center">Connexion</h2>

        <form onSubmit={verification}>
          {/* Email */}
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Email"
          />

          {/* Mot de passe */}
          <label className="block text-sm font-medium mb-1">Mot de passe</label>
          <input
            type="password"
            value={motDePasse}
            onChange={(e) => setMotDePasse(e.target.value)}
            className="w-full px-4 py-2 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Mot de passe"
         />

          {/* Bouton */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
          >
            Se connecter
          </button>

          {/* Liens bas */}
          <div className="flex justify-between mt-4 text-sm">
            <a href="#" className="text-blue-600 hover:underline">
              Mot de passe oublié?
            </a>
            <a href="/inscription" className="text-blue-600 hover:underline">
              S'inscrire
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
