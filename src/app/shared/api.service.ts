import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produit } from './produit.modal';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) { }

  getProduits(): Observable<Produit[]> {
    return this.http.get<Produit[]>(this.baseUrl + '/products');
  }

  getProduitById(id: string): Observable<Produit> {
    return this.http.get<Produit>(this.baseUrl + '/products/' + id);
  }

  addProduit(produit: Produit): Observable<Produit> {
    return this.http.post<Produit>(this.baseUrl + '/products', produit);
  }

  updateProduit(id: string, produit: Produit): Observable<Produit> {
    return this.http.put<Produit>(this.baseUrl + '/products/' + id, produit);
  }

  deleteProduit(id: string): Observable<any> {
    return this.http.delete(this.baseUrl + '/products/' + id);
  }

  getCategories(): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl + '/categories');
  }
}
