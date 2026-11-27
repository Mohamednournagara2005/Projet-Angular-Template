export class Produit {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  stock: number;
  category: string;
  images: string[];
}

export class Categorie {
  id: string;
  name: string;
}
