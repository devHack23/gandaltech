"use client";
import React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FaUserCog, FaBookOpen, FaChartBar, FaTools, FaComments } from "react-icons/fa";

export default function AdminDashboard() {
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

        {/* Footer */}
        <div className="text-center text-xs text-gray-400">⎯ Admin Panel</div>
      </aside>

      {/* Contenu principal */}
      <main className="flex-1 p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-semibold">
            Bienvenue, <span className="text-blue-700">{prenom}</span>
          </h1>
          <button className="bg-gray-200 rounded-full w-8 h-8">⚙️</button>
        </div>

        {/* Statistiques */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Statistiques générales</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-blue-500 text-white rounded-xl p-4 shadow">
              <h3 className="font-bold text-lg">150 Utilisateurs</h3>
              <p className="text-sm mt-2">Etudiants & Professeurs</p>
            </div>
            <div className="bg-green-500 text-white rounded-xl p-4 shadow">
              <h3 className="font-bold text-lg">35 Cours actifs</h3>
              <p className="text-sm mt-2">Cours en ligne disponibles</p>
            </div>
            <div className="bg-yellow-500 text-white rounded-xl p-4 shadow">
              <h3 className="font-bold text-lg">12 Réclamations</h3>
              <p className="text-sm mt-2">En attente de traitement</p>
            </div>
          </div>
        </section>

        {/* Réclamations */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Support & Réclamations récentes</h2>
          <div className="bg-white rounded-xl p-4 shadow space-y-3">
            <div className="border-b pb-2">
              <p className="font-semibold">Etudiant : problème d'accès au cours #23</p>
              <span className="text-sm text-gray-500">Reçue le 16 juillet</span>
            </div>
            <div className="border-b pb-2">
              <p className="font-semibold">Professeur : problème de chargement de vidéo</p>
              <span className="text-sm text-gray-500">Reçue le 15 juillet</span>
            </div>
            <div>
              <p className="font-semibold">Demande de suppression de compte</p>
              <span className="text-sm text-gray-500">Reçue le 14 juillet</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
