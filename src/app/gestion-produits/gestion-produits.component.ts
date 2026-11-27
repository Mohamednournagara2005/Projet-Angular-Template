import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Produit } from '../shared/produit.modal';
import { ApiService } from '../shared/api.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-gestion-produits',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gestion-produits.component.html',
  styleUrl: './gestion-produits.component.css'
})
export class GestionProduitsComponent implements OnInit {
  produits: Produit[] = [];
  editId: string | null = null;
  editProduit: Produit | null = null;
  searchTerm = '';
  pageSize = 6;
  currentPage = 1;

  get produitsFiltres(): Produit[] {
    let liste = this.produits;
    if (this.searchTerm) {
      const terme = this.searchTerm.toLowerCase();
      liste = liste.filter((p) => p.name.toLowerCase().includes(terme));
    }
    return liste;
  }

  get totalPages(): number {
    return Math.ceil(this.produitsFiltres.length / this.pageSize);
  }

  get produitsPage(): Produit[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.produitsFiltres.slice(start, start + this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  constructor(private apiService: ApiService) { }

  ngOnInit() {
    this.chargerProduits();
  }

  chargerProduits() {
    this.apiService.getProduits().subscribe({
      next: (data) => {
        this.produits = data;
        this.produits.reverse(); // afficher les derniers ajouts en premier
        this.currentPage = 1;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des produits', err);
      }
    });
  }

  pagePrecedente() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  pageSuivante() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  allerPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  supprimerProduit(id: string) {
    Swal.fire({
      title: 'Etes-vous sur ?',
      text: "Ce produit sera supprime definitivement !",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Oui, supprimer !',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.apiService.deleteProduit(id).subscribe({
          next: () => {
            this.chargerProduits();
            Swal.fire({
              title: 'Supprime !',
              text: 'Le produit a ete supprime avec succes.',
              icon: 'success',
              timer: 1500,
              showConfirmButton: false
            });
          },
          error: (err) => {
            console.error('Erreur lors de la suppression', err);
            Swal.fire({
              title: 'Erreur',
              text: 'Une erreur est survenue lors de la suppression.',
              icon: 'error'
            });
          }
        });
      }
    });
  }

  modifierProduit(produit: Produit) {
    this.editId = produit.id;
    this.editProduit = { ...produit };
  }

  annulerModification() {
    this.editId = null;
    this.editProduit = null;
  }

  sauvegarderModification() {
    if (!this.editProduit || !this.editId) return;

    this.apiService.updateProduit(this.editId, this.editProduit).subscribe({
      next: () => {
        this.editId = null;
        this.editProduit = null;
        this.chargerProduits();
        Swal.fire({
          title: 'Modifie !',
          text: 'Le produit a ete modifie avec succes.',
          icon: 'success',
          timer: 1500,
          showConfirmButton: false
        });
      },
      error: (err) => {
        console.error('Erreur lors de la modification', err);
        Swal.fire({
          title: 'Erreur',
          text: 'Une erreur est survenue lors de la modification.',
          icon: 'error'
        });
      }
    });
  }
}
