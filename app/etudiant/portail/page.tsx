"use client";
import React from "react";
import { useSearchParams } from "next/navigation";
import {
  FaBook,
  FaChartLine,
  FaEnvelope,
  FaDoorOpen,
  FaUser,
  FaBell,
  FaQuestionCircle,
  FaCogs,
} from "react-icons/fa";

export default function Portail() {
  const searchParams = useSearchParams();
  const prenom = searchParams.get("nom") || "Étudiant";

  const cards = [
    {
      icon: <FaBook className="text-2xl" />,
      title: "Mes Cours",
      description: "Accédez à tous vos cours en ligne.",
      link: "/etudiant/cours",
    },
    {
      icon: <FaChartLine className="text-2xl" />,
      title: "Progression",
      description: "Suivez votre avancement.",
      link: "/etudiant/progression",
    },
    {
      icon: <FaEnvelope className="text-2xl" />,
      title: "Messagerie",
      description: "Discutez avec vos professeurs.",
      link: "../chat",
    },
    {
      icon: <FaBell className="text-2xl" />,
      title: "Notifications",
      description: "Soyez informé en temps réel.",
      link: "/notifications",
    },
    {
      icon: <FaQuestionCircle className="text-2xl" />,
      title: "Support",
      description: "Besoin d'aide ? Contactez-nous.",
      link: "/support",
    },
    {
      icon: <FaCogs className="text-2xl" />,
      title: "Paramètres",
      description: "Gérez votre profil.",
      link: "/parametres",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6 font-sans">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold mb-2 text-blue-800">
          Bienvenue sur votre Portail, {prenom} 👋
        </h1>
        <p className="text-gray-600">Accédez à toutes vos fonctionnalités depuis un seul endroit.</p>
      </header>

      {/* Grid de Cartes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <a
            key={index}
            href={card.link}
            className="bg-white hover:bg-blue-100 transition rounded-xl shadow-md p-6 flex flex-col items-start space-y-4"
          >
            <div className="text-blue-600">{card.icon}</div>
            <h2 className="text-xl font-semibold">{card.title}</h2>
            <p className="text-sm text-gray-600">{card.description}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
 