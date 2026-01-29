import { Component, inject } from '@angular/core';
import { StockService } from './services/stock'; // Ajuste le chemin si besoin

// 1. N'oublie pas d'importer les classes des composants ici
import { FiltreProduitComponent } from './components/filtre-produit/filtre-produit';
import { ProduitCardComponent } from './components/produit-card/produit-card';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [FiltreProduitComponent, 
    ProduitCardComponent,
    CurrencyPipe],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  public stockService = inject(StockService);

  // Instruction 1 : Créer une méthode pour gérer la vente
  // Elle doit prendre en paramètre le 'nom' du produit (string)
  // Elle doit appeler une méthode dans ton service (ex: this.stockService.decrementerStock(nom))
  public vendreProduit(produit : string) {
    this.stockService.decrementerStock(produit);

  }

  
  // Note : Si tu n'as pas encore créé 'decrementerStock' dans ton service, 
  // c'est le moment de le faire ! (Utilise .update() sur ton signal _listeProduits)


}
