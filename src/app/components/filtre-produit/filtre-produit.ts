import { Component, model, effect } from '@angular/core';
import { FiltreProduit } from '../../models/stock.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-filtre-produit',
  imports: [FormsModule],
  templateUrl: './filtre-produit.html',
  styleUrl: './filtre-produit.scss',
})
export class FiltreProduitComponent {
  // Instruction 1 : Déclarer un model.required nommé 'config' de type FiltreProduit
  // Cela permettra la liaison bidirectionnelle [(config)] depuis le parent
  public config = model.required<FiltreProduit>();

  constructor() {
    // Instruction 2 : Créer un effect() qui affiche en console 
    // la valeur de config().recherche à chaque modification
    effect( () => console.log(this.config().recherche));
  }

  // Instruction 3 : Créer une méthode 'onRechercheChange(val: string)'
  // Elle doit faire un .set() sur le model 'config' 
  // en utilisant le spread operator pour ne pas écraser la catégorie
  public onRechercheChange(val : string) {
    this.config.set( ({...this.config() ,recherche : val}))
  }

  // Instruction 4 : Créer une méthode 'onCategorieChange(val: string)'
  // Elle doit faire un .set() sur le model 'config' 
  // en mettant à jour uniquement la catégorie
  public onCategorieChange(val : 'Toutes' | 'Smartphone' | 'Ordinateur' | 'Audio' | 'Tablette') {
    this.config.set( ({ ...this.config(), categorie : val}))
  }
}
