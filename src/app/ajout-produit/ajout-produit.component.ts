import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Produit } from '../shared/produit.modal';
import { ApiService } from '../shared/api.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-ajout-produit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ajout-produit.component.html',
  styleUrl: './ajout-produit.component.css'
})
export class AjoutProduitComponent {
  produit: Produit = {
    id: '',
    name: '',
    description: '',
    price: 0,
    currency: 'USD',
    stock: 0,
    category: '',
    images: []
  };

  imagesInput = ''; // texte brut saisi dans le champ images (separe par des virgules)
  showFormErrors = false;

  constructor(private apiService: ApiService, private router: Router) { }

  ajouterProduit() {
    this.showFormErrors = true;

    // verification simple des champs obligatoires
    if (!this.produit.name || !this.produit.description || !this.produit.category || !this.produit.currency) {
      Swal.fire({
        title: 'Champs manquants',
        text: 'Veuillez remplir tous les champs obligatoires.',
        icon: 'warning'
      });
      return;
    }

    // prix et stock doivent etre des nombres positifs
    if (!this.produit.price || this.produit.price <= 0) {
      Swal.fire({
        title: 'Prix invalide',
        text: 'Le prix doit etre un nombre positif.',
        icon: 'warning'
      });
      return;
    }

    if (!this.produit.stock && this.produit.stock !== 0) {
      Swal.fire({
        title: 'Stock invalide',
        text: 'Le stock doit etre un nombre positif.',
        icon: 'warning'
      });
      return;
    }

    if (this.produit.stock < 0) {
      Swal.fire({
        title: 'Stock invalide',
        text: 'Le stock ne peut pas etre negatif.',
        icon: 'warning'
      });
      return;
    }

    // transformer le texte d'images en tableau (separateur = virgule)
    this.produit.images = this.imagesInput
      .split(',')
      .map((img) => img.trim())
      .filter((img) => img !== '');

    this.apiService.addProduit(this.produit).subscribe({
      next: () => {
        Swal.fire({
          title: 'Ajoute !',
          text: 'Le produit a ete ajoute avec succes.',
          icon: 'success',
          timer: 1500,
          showConfirmButton: false
        }).then(() => {
          this.router.navigate(['/gestion-produits']);
        });
      },
      error: (err) => {
        console.error('Erreur lors de l ajout', err);
        Swal.fire({
          title: 'Erreur',
          text: 'Une erreur est survenue lors de l ajout du produit.',
          icon: 'error'
        });
      }
    });
  }
}
