import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { PanierService } from '../services/panier.service';

@Component({
  selector: 'app-panier',
  imports: [CurrencyPipe],
  templateUrl: './panier.html',
  styleUrl: './panier.scss',
})
export class Panier {
  panierService = inject(PanierService);

  ouvert = signal(false);

  basculer() {
    this.ouvert.update(v => !v);
  }
}
