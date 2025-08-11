import React from 'react'
import { FaStar, FaBook, FaEnvelope, FaUser } from 'react-icons/fa'

export default function StudentDashboard() {
  return (
    <div className="flex min-h-screen font-sans bg-gradient-to-r from-blue-100 to-blue-300">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-900 text-white p-6 flex flex-col justify-between">
        {/* Avatar */}
        <div>
          <div className="flex items-center gap-3 mb-10">
            <div className="w-12 h-12 bg-yellow-400 rounded-full" />
            <div>
              <p className="text-sm font-semibold">Nom</p>
              <div className="w-6 h-1 bg-white mt-1 rounded-full" />
            </div>
          </div>

          {/* Menu */}
          <nav className="space-y-4 text-sm">
            <div className="flex items-center gap-2 hover:text-blue-300">
              <FaBook />
              <span>Mes cours</span>
            </div>
            <div className="flex items-center gap-2 hover:text-blue-300">
              <FaBook />
              <span>Gestion des cours</span>
            </div>
            <div className="flex items-center gap-2 hover:text-blue-300">
              <FaBook />
              <span>Devoir à corriger</span>
            </div>
            <div className="flex items-center gap-2 hover:text-blue-300">
              <FaEnvelope />
              <span>Messages</span>
            </div>
            <div className="flex items-center gap-2 hover:text-blue-300">
              <FaUser />
              <span>Profil</span>
            </div>
          </nav>
        </div>

        {/* Footer */}
        <div className="text-xs text-gray-300 mt-10">E</div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6">
        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 bg-gradient-to-r from-cyan-500 to-green-400 text-white p-6 rounded-xl">
          <div>
            <p className="text-sm">No</p>
            <p className="text-2xl font-bold">250</p>
          </div>
          <div>
            <p className="text-sm">mayenne class</p>
            <p className="text-2xl font-bold flex items-center gap-2">
              4,8 <span className="text-yellow-300"><FaStar /></span>
            </p>
          </div>
        </div>

        {/* Devoirs reçus */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-6">
          <h3 className="text-lg font-semibold mb-4">Derniers devoirs reçus</h3>

          {/* Devoir 1 */}
          <div className="flex justify-between items-center border-b py-2">
            <div>
              <p className="font-semibold">Devoir de philo </p>
              <p className="text-xs text-gray-500">Étudiant • 5 pin 2018</p>
            </div>
            <span className="text-blue-500 text-xl">➔</span>
          </div>

          {/* Devoir 2 */}
          <div className="flex justify-between items-center py-2">
            <div>
              <p className="font-semibold">Dissertation en anglais</p>
              <p className="text-xs text-gray-500">Étudiant • 5 jnité 2018</p>
            </div>
            <span className="text-blue-500 text-xl">➔</span>
          </div>
        </div>

        {/* Bouton */}
        <div className="text-center">
          <button className="bg-yellow-400 text-black font-semibold px-6 py-3 rounded-full hover:bg-yellow-500 transition">
            ↯ nouveau cours cours
          </button>
        </div>
      </main>
    </div>
  )
}
