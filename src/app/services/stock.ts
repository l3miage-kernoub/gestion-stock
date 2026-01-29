import { Injectable, signal, computed } from '@angular/core';
import { Produit, FiltreProduit } from '../models/stock.model';
import { CSV_DATA } from '../data/stock.data';

@Injectable({ providedIn: 'root' })

export class StockService {
  // 1. Crée un signal privé pour la liste des produits
  private readonly _listeProduits = signal<Produit[]>([])
  // 2. Crée un signal pour la configuration du filtre
  public filtreProduits = signal<FiltreProduit>(({recherche : "", categorie : "Toutes"}));
  
  constructor() {
    // 3. Ici, parse le CSV_DATA pour remplir ton signal produits
    const L = CSV_DATA.split("\n").slice(1)
    .map(ligne => { const [n, c, p, s] = ligne.split(";");
      return {nom :n, categorie : c, prix : Number(p), stock : Number(s)};
    });
    this._listeProduits.set(L);
  }

  // 4. Crée une computed pour les produits filtrés
  public produitsFiltre = computed<Produit[]>( () => this._listeProduits()
  .filter(x => 
    (x.categorie === this.filtreProduits().categorie || this.filtreProduits().categorie === "Toutes") &&  x.nom.toLowerCase().includes(this.filtreProduits().recherche)))

  // 5. Crée une computed pour la valeur totale du stock
  public valeurTotalStock = computed(() => this.produitsFiltre().reduce( (acc,v) => {  
    let prix = v.prix * v.stock;
    return acc += prix;
  }, 0))  

  public decrementerStock(article : string) {
   this._listeProduits.update(produits => produits.map(x => {
     if(x.nom === article) {
      x.stock = x.stock -1;
     }
     return x
  }))
  }
}
