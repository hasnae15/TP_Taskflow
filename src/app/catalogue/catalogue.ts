import { Component, signal } from '@angular/core';
import { Produit } from '../produit/produit';
import { Produit as ProduitModel } from '../models/produit.model';

@Component({
  selector: 'app-catalogue',
  imports: [Produit],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.scss',
})
export class Catalogue {
  produits = signal<ProduitModel[]>([
    { id: 1, nom: 'Clavier', prix: 29.9, description: 'Clavier USB AZERTY' },
    { id: 2, nom: 'Souris', prix: 15.5, description: 'Souris sans fil' },
    { id: 3, nom: 'Écran 24"', prix: 139, description: 'Écran Full HD' },
    { id: 4, nom: 'Casque', prix: 45, description: 'Casque avec micro' },
    { id: 5, nom: 'Webcam', prix: 35.99, description: 'Webcam 1080p' },
    { id: 6, nom: 'Clé USB 64 Go', prix: 9.9, description: 'Clé USB 3.0' },
  ]);
}
