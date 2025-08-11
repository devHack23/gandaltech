"use client";

import React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { 
  FaUserCog, FaBookOpen, FaChartBar, 
  FaTools, FaComments, FaUsers, FaChalkboardTeacher 
} from "react-icons/fa";
import { IoMoon } from "react-icons/io5";

export default function StatistiquesPage() {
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
            <div className="flex items-center gap-2 hover:text-gray-300 cursor-pointer">
              <FaBookOpen /> <span><Link href="/admin/GererCours">Gérer les cours</Link></span>
            </div>
            <div className="flex items-center gap-2  text-blue-400 cursor-pointer">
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
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-semibold">Statistiques globales</h1>
          <button className="bg-gray-200 rounded-full w-8 h-8">⚙️</button>
        </div>

        {/* Cartes de données */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          <div className="bg-blue-500 text-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-bold mb-1">Utilisateurs inscrits</h2>
            <p className="text-3xl font-semibold">250</p>
            <p className="text-sm mt-2"><FaUsers className="inline mr-2" />Étudiants & Professeurs</p>
          </div>

          <div className="bg-green-500 text-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-bold mb-1">Cours disponibles</h2>
            <p className="text-3xl font-semibold">42</p>
            <p className="text-sm mt-2"><FaBookOpen className="inline mr-2" />Cours en ligne actifs</p>
          </div>

          <div className="bg-yellow-500 text-white p-6 rounded-xl shadow">
            <h2 className="text-lg font-bold mb-1">Réclamations</h2>
            <p className="text-3xl font-semibold">12</p>
            <p className="text-sm mt-2">En cours de traitement</p>
          </div>
        </section>

        {/* Section d'analyse */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Activité récente</h2>
          <ul className="bg-white rounded-xl p-4 shadow space-y-3 text-sm">
            <li className="border-b pb-2">📌 5 nouveaux utilisateurs inscrits aujourd’hui</li>
            <li className="border-b pb-2">📘 2 nouveaux cours ajoutés cette semaine</li>
            <li className="border-b pb-2">⚠️ 3 réclamations résolues</li>
            <li>👨‍🏫 1 nouveau professeur a rejoint la plateforme</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
