interface Produit {
  id: number;
  nom: string;
  prixUnitaire: number;
  description: string;
  quantiteStock: number;
  type: string;
}

interface Commande {
  id: number;
  nombre: number;
  prixTotal: number;
  facturationId: number;
  produitId: number;
  produitNom: string;
  produitPrixUnitaire: number;
}

interface Facturation {
  id: number;
  codeReference: number;
  ttc: number;
  etat: string;
  utilisateurId: number;
  utilisateurNom: string;
  bilanId: number;
  commandes: Commande[];
  dateFacturation: string;
}

interface Depense {
  id: number;
  intitule: string;
  motif: string;
  auteur: string;
  montant: number;
  valide: boolean;
  annulee: boolean;
  utilisateurId: number;
  utilisateurNom: string;
  bilanId: number;
  dateCreation: string;
}

interface Bilan {
  id: string;
  debutBilan: string;
  finBilan: string | null;
  produits: Produit[];
  facturations: Facturation[];
  depenses: Depense[];
  createdAt: {
    _seconds: number;
    _nanoseconds: number;
  };
  updatedAt: {
    _seconds: number;
    _nanoseconds: number;
  };
}

// Fonction pour récupérer le bilan le plus récent
function findLatestBilan(bilans: Bilan[]): Bilan | null {
  if (!bilans || bilans.length === 0) {
    return null;
  }

  return bilans.reduce((latest, current) => {
    const latestDate = new Date(latest.debutBilan);
    const currentDate = new Date(current.debutBilan);
    return currentDate > latestDate ? current : latest;
  });
}

// Fonction pour récupérer le bilan le plus récent avec une date spécifique
function findLatestBilanByDate(
  bilans: Bilan[],
  dateRecherche?: string,
): Bilan | null {
  if (!bilans || bilans.length === 0) {
    return null;
  }

  let bilansFiltres = bilans;

  // Si une date de recherche est fournie, filtrer par cette date
  if (dateRecherche) {
    bilansFiltres = bilans.filter(bilan =>
      bilan.debutBilan.startsWith(dateRecherche),
    );
  }

  if (bilansFiltres.length === 0) {
    return null;
  }

  return bilansFiltres.reduce((latest, current) => {
    const latestDate = new Date(latest.debutBilan);
    const currentDate = new Date(current.debutBilan);
    return currentDate > latestDate ? current : latest;
  });
}

// Fonction pour récupérer les N bilans les plus récents
function findLatestNBilans(bilans: Bilan[], count: number): Bilan[] {
  if (!bilans || bilans.length === 0) {
    return [];
  }

  return bilans
    .sort(
      (a, b) =>
        new Date(b.debutBilan).getTime() - new Date(a.debutBilan).getTime(),
    )
    .slice(0, count);
}

// Fonction pour récupérer le bilan le plus récent par mois/année
function findLatestBilanByMonth(
  bilans: Bilan[],
  mois: string,
  annee: string,
): Bilan | null {
  const pattern = `${annee}-${mois.padStart(2, '0')}`;
  const bilansDuMois = bilans.filter(bilan =>
    bilan.debutBilan.startsWith(pattern),
  );

  return findLatestBilan(bilansDuMois);
}

// Version avec tri multiple (date + heure)
function findLatestBilanAdvanced(bilans: Bilan[]): Bilan | null {
  if (!bilans || bilans.length === 0) {
    return null;
  }

  return bilans.sort((a, b) => {
    const dateA = new Date(a.debutBilan);
    const dateB = new Date(b.debutBilan);
    return dateB.getTime() - dateA.getTime();
  })[0];
}

// 5. Version avancée avec toutes les options
function findBilansAvances(
  bilans: Bilan[],
  options: {
    dateDebut?: string;
    dateFin?: string;
    limit?: number;
    triPar?: 'date' | 'createdAt';
  } = {},
) {
  let resultats = [...bilans];

  // Filtrage par date de début
  if (options.dateDebut) {
    resultats = resultats.filter(
      bilan => new Date(bilan.debutBilan) >= new Date(options.dateDebut!),
    );
  }

  // Filtrage par date de fin
  if (options.dateFin) {
    resultats = resultats.filter(
      bilan => new Date(bilan.debutBilan) <= new Date(options.dateFin!),
    );
  }

  // Tri
  if (options.triPar === 'createdAt') {
    resultats.sort((a, b) => b.createdAt._seconds - a.createdAt._seconds);
  } else {
    resultats.sort(
      (a, b) =>
        new Date(b.debutBilan).getTime() - new Date(a.debutBilan).getTime(),
    );
  }

  // Limite
  if (options.limit) {
    resultats = resultats.slice(0, options.limit);
  }

  return resultats;
}

// Fonction pour calculer le total des facturations payées d'un bilan
function calculerTotalFacturationsPayees(bilan: Bilan): number {
  if (!bilan.facturations || bilan.facturations.length === 0) {
    return 0;
  }

  return bilan.facturations
    .filter(facturation => facturation.etat === 'Payée')
    .reduce((total, facturation) => total + facturation.ttc, 0);
}

// Fonction pour calculer le total des facturations payées d'un bilan
function calculerTotalStockage(bilan: Bilan): number {
  if (!bilan.produits || bilan.produits.length === 0) {
    return 0;
  }

  return bilan.produits
    .filter(produit => produit.quantiteStock >0)
    .reduce((total, produit) => total + produit.quantiteStock, 0);
}

// Fonction pour calculer le total des dépenses d'un bilan
function calculerTotalDepenses(bilan: Bilan): number {
  if (!bilan.depenses || bilan.depenses.length === 0) {
    return 0;
  }

  return bilan.depenses
    .filter(depense => depense.valide && !depense.annulee)
    .reduce((total, depense) => total + depense.montant, 0);
}

export type {
  Bilan,
  Produit,
  Commande,
  Facturation,
  Depense,
};
export {
  findLatestBilan,
  findLatestBilanByDate,
  findLatestNBilans,
  findLatestBilanByMonth,
  findLatestBilanAdvanced,
  findBilansAvances,
  calculerTotalFacturationsPayees,
  calculerTotalDepenses,
  calculerTotalStockage,
};
