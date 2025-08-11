import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="w-full bg-white">
      {/* Barre de navigation */}
      <div className="flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center space-x-2">
          <Image src="/nv.png" alt="logo" width={80} height={80} />
        </div>

        <ul className="flex mt-4 md:mt-0">
          <li>
            <Link
              href="/connexion"
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
            >
              Connexion
            </Link>
          </li>
        </ul>
      </div>

  <div className="relative w-full h-[500px] md:h-[600px] overflow-hidden">
  {/* Vidéo en arrière-plan */}
  <video
    className="absolute top-0 left-0 w-full h-full object-cover"
    autoPlay
    loop
    muted
    playsInline
    preload="auto"
  >
    <source src="/bgv.mp4" type="video/mp4" />
    Votre navigateur ne supporte pas la vidéo.
  </video>

  {/* Voile sombre pour améliorer la lisibilité */}


  {/* Contenu par-dessus */}
  <div className="relative z-10 flex flex-col justify-center items-center text-center text-white h-full px-4">
    <h1 className="text-3xl md:text-5xl font-bold mb-4">Gandal-Tech</h1>
    <p className="text-base md:text-xl mb-6 max-w-2xl">
      Une plateforme numérique pour une éducation d'excellence
    </p>
    <Link
      href="/inscription"
      className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition"
    >
      S'inscrire
    </Link>
  </div>
</div>


      {/* Bloc des cours populaires */}
      <div id="blog" className="mt-10 px-4 max-w-7xl mx-auto">
        <h1 className="text-2xl md:text-3xl font-bold mb-6">Cours Disponibles</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Carte 1 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src="/cours1.jpg"
              alt="Cours 1"
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-lg md:text-xl font-semibold">
                Introduction au JavaScript
              </h2>
              <p className="text-gray-600 mt-2 text-sm md:text-base">
                Apprenez les bases du JavaScript moderne avec des exercices simples.
              </p>
            </div>
          </div>

          {/* Carte 2 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src="/cours2.jpg"
              alt="Cours 2"
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-lg md:text-xl font-semibold">Design UI/UX</h2>
              <p className="text-gray-600 mt-2 text-sm md:text-base">
                Découvrez les fondements du design d’interfaces et de l’expérience utilisateur.
              </p>
            </div>
          </div>

          {/* Carte 3 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src="/cours3.jpg"
              alt="Cours 3"
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-lg md:text-xl font-semibold">
                Développement Web Fullstack
              </h2>
              <p className="text-gray-600 mt-2 text-sm md:text-base">
                Apprenez à créer des applications web complètes avec React & Node.js.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
