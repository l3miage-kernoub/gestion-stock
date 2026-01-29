import { Component, input, output } from '@angular/core';
import { Produit } from '../../models/stock.model';
import { CurrencyPipe, NgClass } from '@angular/common';

@Component({
  selector: 'app-produit-card',
  imports: [CurrencyPipe, NgClass],
  templateUrl: './produit-card.html',
  styleUrl: './produit-card.scss',
})
export class ProduitCardComponent {
  // Instruction 1 : Déclarer un input nommé 'data'. 
  // Il doit être obligatoire (.required) et de type Produit.
  public data = input.required<Produit>();

  // Instruction 2 : Déclarer un output nommé 'onVendre'.
  // Il doit émettre une chaîne de caractères (le nom du produit).
  public onVendre = output<string>();
  

  // Instruction 3 : Créer une méthode 'vendre()'.
  // Elle doit appeler .emit() sur ton output en lui passant le nom du produit.
  // Optionnel : ne le fais que si le stock est > 0.
  public vendre() {
    this.onVendre.emit(this.data().nom) // ici on émet le nom du produit
  }

}
