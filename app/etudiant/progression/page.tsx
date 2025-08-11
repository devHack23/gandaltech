"use client";
import React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FaBook, FaChartLine, FaEnvelope, FaDoorOpen } from "react-icons/fa";

export default function Progression() {
  const searchParams = useSearchParams();
  const prenom = searchParams.get("nom") || "Utilisateur";

  const cours = [
    { titre: "Mathématiques - Terminale", progression: 75 },
    { titre: "Informatique - Débutant", progression: 40 },
    { titre: "Anglais Oral", progression: 90 },
    { titre: "Physique - Optique", progression: 50 },
  ];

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
            <div className="flex items-center gap-2 hover:text-blue-300">
              <FaBook /> <span><Link href="/etudiant/cours">Mes cours</Link></span>
            </div>
            <div className="flex items-center gap-2 text-blue-300 font-semibold">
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
        <div className="text-center text-xs text-gray-300">⎯ Suivi</div>
      </aside>

      {/* Contenu principal */}
      <main className="flex-1 p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-semibold">
            Progression de <span className="text-green-600">{prenom}</span>
          </h1>
          <button className="bg-gray-200 rounded-full w-8 h-8">⚙️</button>
        </div>

        {/* Liste des cours avec progression */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Vos cours suivis</h2>
          <div className="space-y-4">
            {cours.map((coursItem, index) => (
              <div key={index} className="bg-white p-4 rounded-xl shadow">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold text-gray-800">{coursItem.titre}</h3>
                  <span className="text-sm text-gray-600">
                    {coursItem.progression}% complété
                  </span>
                </div>
                <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden">
                  <div
                    className="h-3 bg-blue-600"
                    style={{ width: `${coursItem.progression}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
