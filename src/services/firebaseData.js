import { collection, getDocs, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

const COLLECTION_OFFRES = "offres";
const COLLECTION_DEMANDES = "demandes";

/** Liste des offres depuis Firestore (avec numéros vendeur/dépôt pour le dashboard). */
export async function getOffres() {
  if (!db) return [];
  const snapshot = await getDocs(collection(db, COLLECTION_OFFRES));
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

/** Liste des demandes depuis Firestore (même structure que moovfamille). */
export async function getDemandes() {
  if (!db) return [];
  const snapshot = await getDocs(collection(db, COLLECTION_DEMANDES));
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

/** Abonnement temps réel aux offres. */
export function subscribeOffres(callback) {
  if (!db) {
    callback([]);
    return () => {};
  }
  const unsub = onSnapshot(collection(db, COLLECTION_OFFRES), (snapshot) => {
    const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    callback(list);
  });
  return unsub;
}

/** Abonnement temps réel aux demandes. */
export function subscribeDemandes(callback) {
  if (!db) {
    callback([]);
    return () => {};
  }
  const unsub = onSnapshot(collection(db, COLLECTION_DEMANDES), (snapshot) => {
    const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    callback(list);
  });
  return unsub;
}

/** Jours restants pour une offre (date + dureeJours). */
export function getJoursRestants(offre) {
  const dateStr = offre?.date;
  if (!dateStr) return { jours: 0, libelle: "—" };
  const dureeJours = offre?.dureeJours != null ? Number(offre.dureeJours) : 30;
  const [y, m, d] = dateStr.split("-").map(Number);
  const dateDebut = new Date(y, m - 1, d);
  const dateFin = new Date(dateDebut);
  dateFin.setDate(dateFin.getDate() + dureeJours);
  const aujourdhui = new Date();
  aujourdhui.setHours(0, 0, 0, 0);
  dateFin.setHours(0, 0, 0, 0);
  const diffMs = dateFin - aujourdhui;
  const jours = Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
  const libelle =
    jours === 0 ? "Expiré" : jours === 1 ? "1 jour restant" : `${jours} jours restants`;
  return { jours, libelle };
}
