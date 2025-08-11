import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(request: Request) {
  const body = await request.json();

  const data = [
    body.nom,
    body.prenom,
    body.email,
    body.adresse,
    body.motsp,
    body.age,
    body.telephone,
    body.sexe,
  ];

  const filePath = path.join(process.cwd(), "data", "utilisateurs.ts");

  const contenu = `export const utilisateurData = ${JSON.stringify(data, null, 2)};\n`;

  try {
    fs.writeFileSync(filePath, contenu, "utf-8");
    return NextResponse.json({ success: true, message: "Données enregistrées dans utilisateurs.ts" });
  } catch (err) {
    return NextResponse.json({ success: false, message: "Erreur d’écriture" });
  }
}
