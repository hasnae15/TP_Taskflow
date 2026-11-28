import { Component, inject, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Produit as ProduitModel } from '../models/produit.model';
import { PanierService } from '../services/panier.service';

@Component({
  selector: 'app-produit',
  imports: [CurrencyPipe],
  templateUrl: './produit.html',
  styleUrl: './produit.scss',
})
export class Produit {
  panierService = inject(PanierService);

  produit = input.required<ProduitModel>();

  ajouter() {
    this.panierService.ajouter(this.produit());
  }
}
