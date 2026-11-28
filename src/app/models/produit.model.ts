export interface Produit {
  id: number;
  nom: string;
  prix: number;
  description: string;
}

export interface LignePanier {
  produit: Produit;
  quantite: number;
}
