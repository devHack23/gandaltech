"use client";

import React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  FaUserCog,
  FaBookOpen,
  FaChartBar,
  FaTools,
  FaComments,
  FaBan,
  FaTrash,
} from "react-icons/fa";

export default function ModerationPage() {
  const searchParams = useSearchParams();
  const prenom = searchParams.get("nom") || "Admin";

  const signalements = [
    {
      id: 1,
      auteur: "Etudiant : Mamadou D.",
      type: "Commentaire inapproprié",
      date: "17 juillet",
      contenu: "Ce cours est nul ! 😡",
    },
    {
      id: 2,
      auteur: "Professeur : Mme Ndiaye",
      type: "Spam signalé",
      date: "16 juillet",
      contenu: "Achetez mon livre ici : http://fake-url.com",
    },
    {
      id: 3,
      auteur: "Etudiant : Binta S.",
      type: "Langage offensant",
      date: "15 juillet",
      contenu: "Réponse inutile, arrêtez de poster !",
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
            <div className="flex items-center gap-2  text-blue-400 cursor-pointer">
              <FaTools /> <span><Link href="/admin/moderation">Modération</Link></span>
            </div>
            <div className="flex items-center gap-2 hover:text-gray-300 cursor-pointer">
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
            Zone de modération
          </h1>
          <button className="bg-gray-200 rounded-full w-8 h-8">⚙️</button>
        </div>

        {/* Signalements */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Contenus signalés</h2>
          <div className="bg-white rounded-xl shadow p-4 space-y-4">
            {signalements.map((item) => (
              <div
                key={item.id}
                className="border-b pb-3 last:border-b-0 last:pb-0"
              >
                <p className="text-sm text-gray-700 mb-1">
                  <strong>{item.auteur}</strong> — {item.type} ({item.date})
                </p>
                <p className="text-gray-600 italic mb-2">"{item.contenu}"</p>
                <div className="flex gap-2">
                  <button className="bg-red-500 text-white px-3 py-1 rounded text-sm flex items-center gap-1 hover:bg-red-600">
                    <FaTrash /> Supprimer
                  </button>
                  <button className="bg-yellow-500 text-white px-3 py-1 rounded text-sm flex items-center gap-1 hover:bg-yellow-600">
                    <FaBan /> Bloquer l'utilisateur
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
