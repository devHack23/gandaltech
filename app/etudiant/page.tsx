"use client"
import React from "react";
import { useSearchParams } from "next/navigation";
import { FaBook, FaChartLine, FaEnvelope, FaDoorOpen, FaUser } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

import '../globals.css';
export default function Dashboard() {
    const searchParams = useSearchParams();
   const prenom = searchParams.get("nom");
  return (
    <div className="flex min-h-screen bg-gray-100 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-900 text-white flex flex-col justify-between py-6 px-4">
        <div>
          {/* Avatar */}
          <div className="flex flex-col items-center mb-10">
            <Image src="/avatar.png" alt="avatar"  width={100} height={100} className=" rounded-full mb-2"/>
            
            <span className="text-sm">amadou</span>
          </div>

          <nav className="space-y-4 text-sm">
            <div className="flex items-center gap-2 hover:text-blue-300">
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
        <div className="text-center text-xs text-gray-300">⎯ Estendant</div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-semibold">
            Bienvenue, <span className="text-green-600">{prenom}</span> !
          </h1>
          <button className="bg-gray-200 rounded-full w-8 h-8">•••</button>
        </div>

        {/* Cours en cours */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Cours en cours</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-blue-500 text-white rounded-xl p-4 shadow " id="hover">
              <h3 className="font-bold">Fendements du pasketing</h3>
              <p className="text-sm mt-2">📘 Étudiant • 8/12</p>
            </div>
            <div className="bg-cyan-400 text-white rounded-xl p-4 shadow"  id="hover">
              <h3 className="font-bold">Introduction s progremeression</h3>
              <p className="text-sm mt-2">📘 Étudiant • 6/12</p>
            </div>
          </div>
        </section>

        {/* Recommandés */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Recommandés pour vous</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-blue-300 text-white rounded-xl p-4 shadow"  id="hover">
              <h3 className="font-bold">Cours d’estiture bnaoas</h3>
              <p className="text-sm mt-2">📘 Étudiant • ➔</p>
            </div>
            <div className="bg-green-500 text-white rounded-xl p-4 shadow"  id="hover">
              <h3 className="font-bold">Marketing pox vente raoaass</h3>
              <p className="text-sm mt-2">📘 Étudiant • ➔</p>
            </div>
          </div>
        </section>

        {/* Notifications */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Notifications</h2>
          <div className="bg-white rounded-xl p-4 shadow flex justify-between items-center">
            <div>
              <p className="font-semibold">📘 Couimon</p>
              <p className="text-sm text-gray-600">Étudiant • 6/12 terminés</p>
            </div>
            <button className="text-blue-600 text-sm">Tours</button>
          </div>
        </section>
      </main>
    </div>
  );
}
