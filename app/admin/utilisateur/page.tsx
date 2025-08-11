"use client";

import React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FaUserCog, FaBookOpen, FaChartBar, FaTools, FaComments, FaEdit, FaTrash } from "react-icons/fa";

const utilisateurs = [
  { id: 1, nom: "Diallo", prenom: "Mamadou", email: "diallo@example.com", role: "Étudiant" },
  { id: 2, nom: "Fall", prenom: "Aminata", email: "aminata@example.com", role: "Professeur" },
  { id: 3, nom: "Sow", prenom: "Ibrahima", email: "sow@example.com", role: "Étudiant" },
];

export default function GererUtilisateurs() {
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
            <div className="flex items-center gap-2  text-blue-400 cursor-pointer">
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
            <div className="flex items-center  hover:text-gray-300  gap-2cursor-pointer">
              <FaComments /> <span><Link href="/admin/support">Support & réclamations</Link></span>
            </div>
          </nav>
        </div>
        <div className="text-center text-xs text-gray-400">⎯ Admin Panel</div>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6">
        <h1 className="text-xl font-semibold mb-6">Gestion des utilisateurs</h1>

        <div className="bg-white shadow rounded-xl overflow-hidden">
          <table className="min-w-full table-auto text-sm">
            <thead className="bg-gray-200 text-gray-700 text-left">
              <tr>
                <th className="px-4 py-3">Nom</th>
                <th className="px-4 py-3">Prénom</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Rôle</th>
                <th className="px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {utilisateurs.map((user, index) => (
                <tr key={user.id} className={`border-b ${index % 2 === 0 ? "bg-white" : "bg-gray-50"}`}>
                  <td className="px-4 py-3">{user.nom}</td>
                  <td className="px-4 py-3">{user.prenom}</td>
                  <td className="px-4 py-3">{user.email}</td>
                  <td className="px-4 py-3">{user.role}</td>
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
