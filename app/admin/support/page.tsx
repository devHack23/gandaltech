"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  FaUserCog,
  FaBookOpen,
  FaChartBar,
  FaTools,
  FaComments,
  FaEnvelopeOpenText,
  FaCheck,
} from "react-icons/fa";

export default function SupportPage() {
  const searchParams = useSearchParams();
  const prenom = searchParams.get("nom") || "Admin";

  const reclamations = [
    {
      id: 1,
      auteur: "Etudiant : Fatou D.",
      sujet: "Impossible d'accéder au cours #12",
      date: "17 juillet",
      statut: "En attente",
    },
    {
      id: 2,
      auteur: "Professeur : M. Ba",
      sujet: "Vidéo ne se charge pas dans le module 4",
      date: "16 juillet",
      statut: "Résolu",
    },
    {
      id: 3,
      auteur: "Etudiant : Moussa K.",
      sujet: "Demande de réinitialisation du mot de passe",
      date: "15 juillet",
      statut: "En cours",
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col justify-between py-6 px-4">
        <div>
          {/* Avatar */}
          <div className="flex flex-col items-center mb-10">
            <div className="w-16 h-16 bg-white rounded-full mb-2" />
            <span className="text-sm">{prenom}</span>
          </div>

          {/* Menu Admin */}
          <nav className="space-y-4 text-sm">
            <div className="flex items-center gap-2 hover:text-gray-300 cursor-pointer">
              <FaUserCog /> <span><Link href="/admin/utilisateur">Gérer les utilisateurs</Link></span>
            </div>
            <div className="flex items-center gap-2 hover:text-gray-300 cursor-pointer">
              <FaBookOpen /> <span><Link href="/admin/GererCours">Gérer les cours</Link></span>
            </div>
            <div className="flex items-center gap-2 hover:text-gray-300 cursor-pointer">
              <FaChartBar /> <span><Link href="/admin/statistique">Statistiques globales</Link></span>
            </div>
            <div className="flex items-center gap-2 hover:text-gray-300 cursor-pointer">
              <FaTools /> <span><Link href="/admin/moderation">Modération</Link></span>
            </div>
            <div className="flex items-center gap-2 text-blue-400 cursor-pointer">
              <FaComments /> <span><Link href="/admin/support">Support & réclamations</Link></span>
            </div>
          </nav>
        </div>

        {/* Footer */}
        <div className="text-center text-xs text-gray-400">⎯ Admin Panel</div>
      </aside>

      {/* Contenu principal */}
      <main className="flex-1 p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-semibold">
            Support & Réclamations
          </h1>
          <button className="bg-gray-200 rounded-full w-8 h-8">⚙️</button>
        </div>

        {/* Liste des réclamations */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Réclamations récentes</h2>
          <div className="bg-white rounded-xl shadow p-4 space-y-4">
            {reclamations.map((item) => (
              <div key={item.id} className="border-b last:border-b-0 pb-3">
                <p className="font-semibold">{item.sujet}</p>
                <p className="text-sm text-gray-600 mb-1">
                  {item.auteur} • Reçue le {item.date}
                </p>
                <div className="flex justify-between items-center">
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded ${
                      item.statut === "Résolu"
                        ? "bg-green-100 text-green-600"
                        : item.statut === "En attente"
                        ? "bg-yellow-100 text-yellow-600"
                        : "bg-blue-100 text-blue-600"
                    }`}
                  >
                    {item.statut}
                  </span>
                  <button className="flex items-center gap-1 text-sm text-blue-600 hover:underline">
                    <FaEnvelopeOpenText /> Répondre
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
