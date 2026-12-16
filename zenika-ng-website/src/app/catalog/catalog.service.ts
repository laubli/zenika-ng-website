import { computed, inject, Injectable, signal } from "@angular/core";
import { Product } from "./product/product";
import { HttpClient } from "@angular/common/http";
import { tap } from "rxjs/internal/operators/tap";
import { Observable } from "rxjs/internal/Observable";

@Injectable({
  providedIn: 'root'
})
export class CatalogService {
    private httpClient = inject(HttpClient);

    private _products = signal<Product[] | undefined>(undefined);
    products = this._products.asReadonly();

    fetchProducts(): Observable<Product[]> {
        return this.httpClient
        .get<Product[]>('http://localhost:8081/api/products')
        .pipe(tap((products) => this._products.set(products)));
    }
    
    hasProductsInStock = computed<boolean>(() => {
        return (this.products() ?? []).some(product => product.stock > 0);
    });

    decreaseStock(productId: string): void {
        this._products.update((products) =>
        (products ?? []).map((p) => 
            (p.id === productId  && p.stock > 0 ? { ...p, stock: p.stock - 1 } : p)),
        );
    }
}