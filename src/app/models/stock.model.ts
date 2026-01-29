export interface Produit {
  nom: string;
  categorie: string;
  prix: number;
  stock: number;
}

export interface FiltreProduit {
  recherche: string;
  categorie: 'Toutes' | 'Smartphone' | 'Ordinateur' | 'Audio' | 'Tablette';
}