import { Component, signal, model } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formulaire',
  imports: [FormsModule],
  templateUrl: './formulaire.html',
  styleUrl: './formulaire.scss',
})
export class Formulaire {
  
  email = signal('');

  
  nom = model('');

  onEmailInput(event: Event) {
    this.email.set((event.target as HTMLInputElement).value);
  }

  envoyer() {
    console.log('Email :', this.email());
    console.log('Nom :', this.nom());
  }
  
}