import { Injectable, computed, signal } from '@angular/core';
import { LignePanier, Produit } from '../models/produit.model';

@Injectable({ providedIn: 'root' })
export class PanierService {
  private lignes = signal<LignePanier[]>([]);

  // le panier en lecture seule pour les composants
  panier = this.lignes.asReadonly();

  // les 2 computed properties
  nombreArticles = computed(() =>
    this.lignes().reduce((somme, l) => somme + l.quantite, 0)
  );

  total = computed(() =>
    this.lignes().reduce((somme, l) => somme + l.produit.prix * l.quantite, 0)
  );

  ajouter(produit: Produit) {
    const existe = this.lignes().some(l => l.produit.id === produit.id);

    if (existe) {
      this.lignes.update(items =>
        items.map(l =>
          l.produit.id === produit.id ? { ...l, quantite: l.quantite + 1 } : l
        )
      );
    } else {
      this.lignes.update(items => [...items, { produit, quantite: 1 }]);
    }
  }

  retirer(id: number) {
    this.lignes.update(items => items.filter(l => l.produit.id !== id));
  }

  vider() {
    this.lignes.set([]);
  }
}
