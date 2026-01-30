// Données de démonstration — même structure que Firestore (moovfamille)

export const offres = [
  { id: '1', type: 'Mois', duree: '30 jours', dureeJours: 30, prix: 7500, date: '2025-01-29', contactVendeur: '+229 90 11 22 33', numeroDepot: '+229 97 11 22 33' },
  { id: '2', type: 'Hebdo', duree: '7 jours', dureeJours: 7, prix: 1750, date: '2025-01-29', contactVendeur: '+229 90 44 55 66', numeroDepot: '' },
  { id: '3', type: 'Mois', duree: '30 jours', dureeJours: 30, prix: 7500, date: '2025-01-28', contactVendeur: '+229 90 77 88 99', numeroDepot: '+229 97 77 88 99' },
  { id: '4', type: 'Jour', duree: '1 jour', dureeJours: 1, prix: 250, date: '2025-01-28', contactVendeur: '+229 90 00 11 22', numeroDepot: '—' },
];

export const demandes = [
  { id: 'd1', offreId: '1', contact: '+229 12 34 56 78', message: 'Je souhaite rejoindre', date: '2025-01-29' },
  { id: 'd2', offreId: '2', contact: '+229 98 76 54 32', message: '', date: '2025-01-29' },
  { id: 'd3', offreId: '1', contact: '+229 11 22 33 44', message: 'Disponible tout de suite', date: '2025-01-28' },
];
