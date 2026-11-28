import { Component, signal } from '@angular/core';
import { Panier } from '../panier/panier';

@Component({
  selector: 'app-header',
  imports: [Panier],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  title = signal('TaskFlow');
}
