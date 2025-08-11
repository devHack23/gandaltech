"use client";

import React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FaUserCog, FaBookOpen, FaChartBar, FaTools, FaComments, FaEdit, FaTrash } from "react-icons/fa";

const cours = [
  { id: 1, titre: "Introduction à la Programmation", professeur: "A. Diop", inscrits: 45 },
  { id: 2, titre: "Marketing Digital", professeur: "M. Ndiaye", inscrits: 30 },
  { id: 3, titre: "Mathématiques Appliquées", professeur: "S. Diallo", inscrits: 52 },
];

export default function GererCours() {
  const searchParams = useSearchParams();
  const prenom = searchParams.get("nom") || "Admin";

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
            <div className="flex items-center gap-2  text-blue-400  cursor-pointer">
              <FaBookOpen /> <span><Link href="/admin/GererCours">Gérer les cours</Link></span>
            </div>
            <div className="flex items-center gap-2 hover:text-gray-300 cursor-pointer">
              <FaChartBar /> <span><Link href="/admin/statistique">Statistiques globales</Link></span>
            </div>
            <div className="flex items-center gap-2 hover:text-gray-300 cursor-pointer">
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
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-semibold">Gestion des cours</h1>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            + Ajouter un cours
          </button>
        </div>

        <div className="bg-white shadow rounded-xl overflow-hidden">
          <table className="min-w-full table-auto text-sm">
            <thead className="bg-gray-200 text-gray-700 text-left">
              <tr>
                <th className="px-4 py-3">Titre du cours</th>
                <th className="px-4 py-3">Professeur</th>
                <th className="px-4 py-3">Étudiants inscrits</th>
                <th className="px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {cours.map((c, index) => (
                <tr key={c.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  <td className="px-4 py-3">{c.titre}</td>
                  <td className="px-4 py-3">{c.professeur}</td>
                  <td className="px-4 py-3">{c.inscrits}</td>
                  <td className="px-4 py-3 text-center space-x-3">
                    <button className="text-blue-600 hover:underline flex items-center gap-1">
                      <FaEdit /> Modifier
                    </button>
                    <button className="text-red-600 hover:underline flex items-center gap-1">
                      <FaTrash /> Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
