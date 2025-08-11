"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  FaBook,
  FaChartLine,
  FaEnvelope,
  FaDoorOpen,
  FaPaperPlane,
} from "react-icons/fa";

export default function Messages() {
  const searchParams = useSearchParams();
  const prenom = searchParams.get("nom") || "Étudiant";

  const [messages, setMessages] = useState([
    { sender: "prof", text: "Bonjour, avez-vous commencé le devoir ?" },
    { sender: "etudiant", text: "Oui, je travaille dessus ce soir." },
  ]);

  const [newMessage, setNewMessage] = useState("");

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    setMessages([...messages, { sender: "etudiant", text: newMessage }]);
    setNewMessage("");
  };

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
            <div className="flex items-center gap-2 hover:text-blue-300 font-semibold">
              <FaChartLine /> <span><Link href="/etudiant/progression">Progression</Link></span>
            </div>
            <div className="flex items-center gap-2 text-blue-300 ">
              <FaEnvelope /> <span><Link href="../chat">Message</Link></span>
            </div>
            <div className="flex items-center gap-2 hover:text-blue-300">
              <FaDoorOpen /> <span><Link href="/etudiant/portail">Portail</Link></span>
            </div>
          </nav>
        </div>

        {/* Footer */}
        <div className="text-center text-xs text-gray-300">⎯ Discussion</div>
      </aside>

      {/* Contenu principal */}
      <main className="flex-1 p-6 flex flex-col">
        <h1 className="text-xl font-semibold mb-4">Messagerie avec votre professeur</h1>

      <div className="bg-white px-6 py-4 border-b rounded-t-xl shadow-sm">
  <h2 className="text-xl font-semibold text-gray-800">
    Discussion avec <span className="text-blue-600">M. Diallo</span>
  </h2>
</div>

        {/* Zone de messages */}
        <div className="flex-1 bg-white p-4 rounded-xl shadow overflow-y-auto mb-4">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`mb-2 max-w-[75%] px-3 py-2 rounded-lg ${
                msg.sender === "etudiant"
                  ? "bg-blue-500 text-white self-end ml-auto"
                  : "bg-gray-200 text-gray-800"
              }`}
            >
              {msg.text}
            </div>
          ))}
        </div>

        {/* Nom du destinataire (professeur) */}

        {/* Formulaire d’envoi */}
        <form onSubmit={sendMessage} className="flex items-center gap-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Écrire un message..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition"
          >
            <FaPaperPlane />
          </button>
        </form>
      </main>
    </div>
  );
}
