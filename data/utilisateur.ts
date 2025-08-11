export interface Utilisateur {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  adresse: string;
  role: "etudiant" | "professeur";
  sexe: "masculin" | "feminin";
  age: number;
  motDePasse: string;
}

// Liste d’utilisateurs (étudiants et professeurs)
export const utilisateurs: Utilisateur[] = [
  {
    id: 1,
    nom: "Diallo",
    prenom: "Mamadou",
    email: "mamadou.diallo@example.com",
    telephone: "771234567",
    adresse: "Dakar, Sénégal",
    role: "etudiant",
    sexe: "masculin",
    age: 22,
    motDePasse: "mdp1234"
  },
  {
    id: 2,
    nom: "Fall",
    prenom: "Aissatou",
    email: "aissatou.fall@example.com",
    telephone: "781112233",
    adresse: "Thiès, Sénégal",
    role: "etudiant",
    sexe: "feminin",
    age: 20,
    motDePasse: "passetudiant"
  },
  {
    id: 3,
    nom: "Ba",
    prenom: "Ibrahima",
    email: "ibrahima.ba@example.com",
    telephone: "765432198",
    adresse: "Saint-Louis",
    role: "professeur",
    sexe: "masculin",
    age: 35,
    motDePasse: "prof123"
  },
  {
    id: 4,
    nom: "Ndoye",
    prenom: "Fatou",
    email: "fatou.ndoye@example.com",
    telephone: "771112233",
    adresse: "Ziguinchor",
    role: "professeur",
    sexe: "feminin",
    age: 40,
    motDePasse: "profpwd"
  }
];
