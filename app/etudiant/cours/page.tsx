"use client";
import React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FaBook, FaChartLine, FaEnvelope, FaDoorOpen, FaUserGraduate } from "react-icons/fa";

export default function PageCours() {
  const searchParams = useSearchParams();
  const prenom = searchParams.get("nom") || "Utilisateur";

  return (
    <div className="flex min-h-screen bg-gray-100 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-900 text-white flex flex-col justify-between py-6 px-4">
        <div>
          {/* Avatar */}
          <div className="flex flex-col items-center mb-10">
            <div className="w-16 h-16 bg-white rounded-full mb-2" />
            <span className="text-sm">{prenom}</span>
          </div>

          {/* Menu */}
          <nav className="space-y-4 text-sm">
            <div className="flex items-center gap-2 text-blue-300 ">
              <FaBook /> <span><Link href="/etudiant/cours">Mes cours</Link></span>
            </div>
            <div className="flex items-center gap-2 font-semibold hover:text-blue-300">
              <FaChartLine /> <span><Link href="/etudiant/progression">Progression</Link></span>
            </div>
            <div className="flex items-center gap-2 hover:text-blue-300">
              <FaEnvelope /> <span><Link href="../chat">Message</Link></span>
            </div>
            <div className="flex items-center gap-2 hover:text-blue-300">
              <FaDoorOpen /> <span><Link href="/etudiant/portail">Portail</Link></span>
            </div>
          </nav>
        </div>

        {/* Footer */}
        <div className="text-center text-xs text-gray-300">⎯ Espace Cours</div>
      </aside>

      {/* Contenu principal */}
      <main className="flex-1 p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-semibold">
            Bonjour, <span className="text-green-600">{prenom}</span>
          </h1>
          <button className="bg-gray-200 rounded-full w-8 h-8">⚙️</button>
        </div>

        {/* Cours suivis */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Vos cours en cours</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-indigo-500 text-white rounded-xl p-4 shadow">
              <h3 className="font-bold">Mathématiques - Terminale</h3>
              <p className="text-sm mt-2">📘 9/12 modules complétés</p>
            </div>
            <div className="bg-teal-400 text-white rounded-xl p-4 shadow">
              <h3 className="font-bold">Informatique - Débutant</h3>
              <p className="text-sm mt-2">📘 3/10 modules complétés</p>
            </div>
          </div>
        </section>

        {/* Cours disponibles */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Cours disponibles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl p-4 shadow border">
              <h3 className="font-bold">Anglais Oral</h3>
              <p className="text-sm text-gray-600 mt-2">👨‍🏫 Prof. Diop</p>
              <button className="mt-3 px-4 py-1 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700">Commencer</button>
            </div>
            <div className="bg-white rounded-xl p-4 shadow border">
              <h3 className="font-bold">Physique - Optique</h3>
              <p className="text-sm text-gray-600 mt-2">👨‍🏫 Prof. Sow</p>
              <button className="mt-3 px-4 py-1 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700">Commencer</button>
            </div>
            <div className="bg-white rounded-xl p-4 shadow border">
              <h3 className="font-bold">Économie Générale</h3>
              <p className="text-sm text-gray-600 mt-2">👨‍🏫 Prof. Bâ</p>
              <button className="mt-3 px-4 py-1 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700">Commencer</button>
            </div>
          </div>
        </section>

        {/* Cours favoris */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Vos cours favoris</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-yellow-400 text-white rounded-xl p-4 shadow">
              <h3 className="font-bold">Philosophie Terminale</h3>
              <p className="text-sm mt-2">⭐ Ajouté récemment</p>
            </div>
            <div className="bg-purple-500 text-white rounded-xl p-4 shadow">
              <h3 className="font-bold">Programmation Web</h3>
              <p className="text-sm mt-2">⭐ 5/15 leçons</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

