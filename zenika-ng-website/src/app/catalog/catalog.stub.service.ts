import { Injectable, signal, computed } from "@angular/core";
import { CatalogService } from "./catalog.service";
import { Product } from "../product/product";

// Note: do not use `{ providedIn: "root" }` metadata
// because the stub will be provided manually in our tests.
@Injectable()
export class CatalogStubService implements Partial<CatalogService> {
   products = signal<Product[]>([
    {
        "id": "welsch",
        "title": "Coding the welsch",
        "description": "Tee-shirt col rond - Homme",
        "photo": "/assets/coding-the-welsch.jpg",
        "price": 20,
        "stock": 2
    }  
    ]);
    
    hasProductsInStock = computed<boolean>(() => {
        return this.products().some(product => product.stock > 0);
    });

    decreaseStock(productId: string): void {
        this.products.update((products) =>
        products.map((p) => 
            (p.id === productId  && p.stock > 0 ? { ...p, stock: p.stock - 1 } : p)),
        );
    }
}